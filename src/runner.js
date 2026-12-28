import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  applySteps, createRunRecord, getBizline, getProject, readRun, readVersion, runDir, saveRunRecord,
  updateLastRun, withLock, writeRunEvidence, StoreError,
} from './store.js'
import {
  abortError, buildHealPrompt, buildStepPrompt, createRunSession, extractJson, parseStepResult,
  resolveModelSelection, runAgentTurn, runAnalysisPrompt,
} from './analysis.js'
import { buildStepContextBlock, checkRunReadiness, loadRunConfig } from './config-store.js'
import { runActionScript } from './action-executor.js'
import {
  clearActionCapture, deleteScriptCache, readScriptCache, recordScriptCacheResult,
  setActionCaptureContext, stepFingerprint, takePendingActionScript, writeScriptCache,
} from './script-cache.js'

const activeRuns = new Map() // runId -> { controller, promise, workspaceDir, sessionHandle }
const workspaceActiveRun = new Map() // workspaceDir -> runId

export class RunnerError extends Error {
  constructor(message, code = 'RUN_ERROR', details) {
    super(message)
    this.code = code
    this.details = details
  }
}

export function activeRunId(workspaceDir) {
  return workspaceActiveRun.get(workspaceDir) ?? null
}

export function workspaceOfAgent(ctx, agent) {
  try {
    const wd = ctx.get('workingDirectory')
    const dir = wd?.get?.(agent?.session)
    if (typeof dir === 'string' && dir) return dir
  } catch { /* ignore */ }
  return agent?.session?.header?.cwd || process.cwd()
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))
}

const TERMINAL = new Set(['passed', 'failed', 'cancelled', 'error'])

function stepStatusLabel(status) {
  return ({ pending: '待执行', running: '执行中', passed: '通过', failed: '失败', cancelled: '已取消', skipped: '已跳过' }[status] || status)
}

function channelLabel(step) {
  if (step.channel === 'terminal') return '终端'
  if (step.execSource === 'script_cache') return '动作脚本(缓存)'
  return '会话'
}

export async function patchRun(workspaceDir, runId, mutate) {
  return withLock(`${workspaceDir}:run:${runId}`, async () => {
    const run = await readRun(workspaceDir, runId)
    const result = await mutate(run)
    await saveRunRecord(workspaceDir, result || run)
    return result || run
  })
}

export async function writeRunReport(workspaceDir, run) {
  const md = []
  md.push(`# 试金石运行报告：${run.bizlineName} v${run.version}`)
  md.push('')
  md.push(`- 运行 ID：${run.id}`)
  md.push(`- 业务线：${run.bizlineName}（${run.domain || '未分组'}）`)
  md.push(`- 版本：v${run.version}`)
  md.push(`- 状态：${run.status}`)
  md.push(`- 开始：${run.startedAt || '-'}`)
  md.push(`- 结束：${run.finishedAt || '-'}`)
  md.push(`- 摘要：${run.summary || '-'}`)
  md.push('')
  md.push('## 步骤结果')
  md.push('')
  for (const step of run.steps) {
    md.push(`### ${step.title}（${stepStatusLabel(step.status)} · ${channelLabel(step)}）`)
    md.push('')
    if (step.error) md.push(`- 错误：${step.error}`)
    if (step.durationMs != null) md.push(`- 耗时：${step.durationMs} ms`)
    if (step.sessionId) md.push(`- 会话：${step.sessionId}`)
    if (step.output) {
      md.push('')
      md.push('```')
      md.push(String(step.output).slice(0, 6000))
      md.push('```')
    }
    md.push('')
  }
  if (run.heal) {
    md.push('## 失败分析与自愈')
    md.push('')
    md.push(`- 状态：${run.heal.status}`)
    if (run.heal.verdict) md.push(`- 判定：${run.heal.verdict}`)
    if (run.heal.summary) md.push(`- 结论：${run.heal.summary}`)
    if (run.heal.rationale) md.push(`- 依据：${run.heal.rationale}`)
    if (run.heal.proposalVersion) md.push(`- 待启用版本：v${run.heal.proposalVersion}`)
    if (run.heal.reason) md.push(`- 说明：${run.heal.reason}`)
    if (run.heal.error) md.push(`- 错误：${run.heal.error}`)
    md.push('')
  }
  const mdText = md.join('\n')
  const rows = run.steps.map(step => `<tr>
    <td>${escapeHtml(step.title)}</td>
    <td>${escapeHtml(channelLabel(step))}</td>
    <td>${escapeHtml(stepStatusLabel(step.status))}</td>
    <td>${step.durationMs != null ? `${step.durationMs} ms` : '-'}</td>
    <td>${escapeHtml(step.error || '')}</td>
  </tr>`).join('')
  const detailBlocks = run.steps.filter(s => s.output || s.error).map(step => `<details>
    <summary>${escapeHtml(step.title)} · ${escapeHtml(stepStatusLabel(step.status))}</summary>
    ${step.error ? `<p class="err">${escapeHtml(step.error)}</p>` : ''}
    ${step.output ? `<pre>${escapeHtml(String(step.output).slice(0, 12000))}</pre>` : ''}
  </details>`).join('')
  const healBlock = run.heal ? `<section class="heal">
    <h2>失败分析与自愈</h2>
    <p>状态：${escapeHtml(run.heal.status)}${run.heal.verdict ? ` · 判定：${escapeHtml(run.heal.verdict)}` : ''}</p>
    ${run.heal.summary ? `<p>结论：${escapeHtml(run.heal.summary)}</p>` : ''}
    ${run.heal.rationale ? `<p>依据：${escapeHtml(run.heal.rationale)}</p>` : ''}
    ${run.heal.proposalVersion ? `<p>已生成待启用版本 v${run.heal.proposalVersion}</p>` : ''}
    ${run.heal.reason ? `<p>说明：${escapeHtml(run.heal.reason)}</p>` : ''}
    ${run.heal.error ? `<p class="err">${escapeHtml(run.heal.error)}</p>` : ''}
  </section>` : ''
  const color = run.status === 'passed' ? '#1a7f37' : run.status === 'failed' || run.status === 'error' ? '#cf222e' : '#9a6700'
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>试金石运行报告 · ${escapeHtml(run.bizlineName)}</title>
<style>
body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;max-width:960px;margin:32px auto;padding:0 20px;color:#1f2328;line-height:1.6}
h1{font-size:22px;margin:0 0 12px} h2{font-size:17px;margin-top:24px}
.meta{color:#59636e;font-size:13px} .status{display:inline-block;padding:2px 10px;border-radius:999px;color:#fff;background:${color};font-size:12px}
table{border-collapse:collapse;width:100%;font-size:13px;margin-top:12px} th,td{border:1px solid #d0d7de;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#f6f8fa} pre{background:#f6f8fa;padding:12px;border-radius:6px;overflow:auto;font-size:12px;white-space:pre-wrap}
details{margin-top:10px} .err{color:#cf222e} .heal{margin-top:20px;padding:12px 16px;border:1px solid #d0d7de;border-radius:8px;background:#f6f8fa}
</style></head><body>
<h1>试金石运行报告 · ${escapeHtml(run.bizlineName)} v${run.version}</h1>
<p><span class="status">${escapeHtml(run.status)}</span></p>
<p class="meta">运行 ID：${escapeHtml(run.id)} · 域：${escapeHtml(run.domain || '未分组')} · 开始：${escapeHtml(run.startedAt || '-')} · 结束：${escapeHtml(run.finishedAt || '-')}</p>
<p>${escapeHtml(run.summary || '')}</p>
<h2>步骤结果</h2>
<table><thead><tr><th>步骤</th><th>通道</th><th>状态</th><th>耗时</th><th>错误</th></tr></thead><tbody>${rows}</tbody></table>
<h2>步骤详情</h2>
${detailBlocks || '<p>暂无详情</p>'}
${healBlock}
</body></html>`
  const dir = runDir(workspaceDir, run.id)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'report.md'), mdText, 'utf8')
  await writeFile(join(dir, 'report.html'), html, 'utf8')
  run.reportPath = 'report.html'
  run.reportMarkdownPath = 'report.md'
  return run
}

export async function startRun(ctx, options) {
  const { workspaceDir, bizlineId, version, modelSelection, source = 'ui' } = options
  if (!bizlineId) throw new RunnerError('缺少 bizline_id', 'INVALID')
  if (workspaceActiveRun.has(workspaceDir)) {
    throw new RunnerError('该工作区已有正在运行的测试，请等待完成或先取消', 'RUN_BUSY')
  }
  const meta = await getBizline(workspaceDir, bizlineId)
  if (meta.deletedAt) throw new RunnerError('业务线在回收站中，请先恢复后再运行', 'INVALID')
  if (meta.enabled === false) throw new RunnerError('业务线已停用，不能发起运行；请先在业务线维护中启用', 'INVALID')
  const readiness = await checkRunReadiness(workspaceDir)
  if (!readiness.ok) throw new RunnerError(readiness.issues.join('；') || '项目配置不完整，无法发起运行', 'INVALID')
  const versionNumber = version != null && version !== '' ? Number(version) : meta.activeVersion
  if (!Number.isInteger(versionNumber)) throw new RunnerError('version 必须是整数', 'INVALID')
  const versionData = await readVersion(workspaceDir, bizlineId, versionNumber)
  if (versionData.status === 'dismissed') throw new RunnerError('该版本已被忽略，不能运行', 'INVALID')
  const project = await getProject(workspaceDir)
  const runId = `run_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  const now = new Date().toISOString()
  const run = {
    id: runId,
    bizlineId,
    bizlineName: meta.name,
    domain: meta.domain || '未分组',
    version: versionNumber,
    versionStatus: versionData.status,
    source,
    status: 'running',
    startedAt: now,
    finishedAt: null,
    currentStepIndex: 0,
    model: null,
    steps: versionData.steps.map(step => ({
      stepId: step.id,
      title: step.title,
      channel: step.exec?.kind === 'terminal' ? 'terminal' : 'session',
      status: 'pending',
      startedAt: null,
      finishedAt: null,
      durationMs: null,
      exitCode: null,
      output: null,
      error: null,
      sessionId: null,
      evidenceFile: null,
    })),
    summary: null,
    heal: null,
    reportPath: null,
    reportMarkdownPath: null,
    jobId: null,
    readinessWarnings: readiness.warnings || [],
    configSnapshot: null,
  }
  await createRunRecord(workspaceDir, run)
  workspaceActiveRun.set(workspaceDir, runId)
  const controller = new AbortController()
  const runtime = { controller, promise: null, workspaceDir, sessionHandle: null }
  activeRuns.set(runId, runtime)
  await updateLastRun(workspaceDir, bizlineId, { runId, status: 'running', version: versionNumber, startedAt: now, finishedAt: null })

  let started = false
  const launch = (job) => {
    if (started) return
    started = true
    runtime.promise = executeRun(ctx, workspaceDir, run, versionData, controller, runtime, modelSelection, job)
  }
  const jobs = ctx.get('jobs')
  let registered = false
  if (jobs?.start) {
    try {
      jobs.start({
        kind: 'touchstone-run',
        label: `试金石运行：${meta.name} v${versionNumber}`,
        description: `业务线「${meta.name}」v${versionNumber}`,
        run: (job) => {
          run.jobId = job.id
          void saveRunRecord(workspaceDir, run)
          launch(job)
          const done = runtime.promise.then(result => ({
            status: result.status === 'cancelled' ? 'killed' : result.status === 'passed' ? 'completed' : 'failed',
            detail: result.summary || undefined,
            result: JSON.stringify({ runId: result.id, status: result.status }),
          })).catch(error => ({ status: 'failed', detail: String(error?.message ?? error) }))
          return { cancel: () => { void cancelRun(ctx, workspaceDir, resultId(runId)) }, done }
        },
      })
      registered = true
    } catch {
      registered = false
    }
  }
  if (!registered) launch(null)
  return { run, meta, versionData, project }
}

function resultId(runId) { return runId }

async function executeRun(ctx, workspaceDir, run, versionData, controller, runtime, modelSelection, job) {
  const project = await getProject(workspaceDir)
  const bizlineMeta = await getBizline(workspaceDir, run.bizlineId).catch(() => null)
  const runConfig = await loadRunConfig(workspaceDir).catch(() => null)
  if (runConfig) {
    run.configSnapshot = {
      envId: runConfig.environment?.id ?? null,
      envName: runConfig.environment?.name ?? null,
      baseUrl: runConfig.environment?.baseUrl ?? null,
      accountRoles: runConfig.accounts.map(a => ({ id: a.id, roleLabel: a.roleLabel, username: a.username })),
      materialIds: runConfig.materials.map(m => m.id),
      menuSyncedAt: runConfig.menuSync?.syncedAt ?? null,
      rules: runConfig.rules.map(r => ({ id: r.id, title: r.title })),
    }
  }
  const ms = resolveModelSelection(ctx, modelSelection)
  run.model = ms ? { provider: ms.provider, model: ms.model } : null
  let sessionHandle = null
  let cancelled = false
  const save = async () => { await saveRunRecord(workspaceDir, run) }
  const progress = (line) => { try { job?.updateProgress?.(line) } catch { /* ignore */ } }
  const ensureSession = async () => {
    if (sessionHandle) return sessionHandle
    if (!ms) throw new Error('未配置可用模型，无法执行会话通道步骤')
    sessionHandle = await createRunSession(ctx, workspaceDir, ms)
    runtime.sessionHandle = sessionHandle
    return sessionHandle
  }

  try {
    await save()
    const stepsDef = versionData.steps
    for (let i = 0; i < run.steps.length; i++) {
      if (controller.signal.aborted) { cancelled = true; break }
      const stepRun = run.steps[i]
      const stepDef = stepsDef[i]
      run.currentStepIndex = i
      stepRun.status = 'running'
      stepRun.startedAt = new Date().toISOString()
      const startedMs = Date.now()
      progress(`${i + 1}/${run.steps.length} ${stepRun.title}`)
      await save()
      try {
        if (stepRun.channel === 'terminal') {
          const shell = ctx.get('shell')
          if (!shell) throw new Error('dsh shell 服务不可用')
          const command = stepDef.exec?.command
          if (!command) throw new Error('终端通道步骤缺少执行命令')
          const timeoutMs = Number(stepDef.exec?.timeoutMs) || Number(project.settings?.stepTimeoutMs) || 300000
          const handle = await shell.execute(shell.resolve({ command, workdir: workspaceDir, timeoutMs, signal: controller.signal }))
          const result = await handle.result()
          stepRun.exitCode = result.exitCode
          const stdout = String(result.stdout?.text ?? '')
          const stderr = String(result.stderr?.text ?? '')
          stepRun.output = `${stdout}${stderr ? `\n[stderr]\n${stderr}` : ''}`.trim().slice(0, 20000)
          stepRun.evidenceFile = await writeRunEvidence(workspaceDir, run.id, `${String(i + 1).padStart(2, '0')}-${stepRun.stepId}.log`,
            `Command: ${command}\nExit: ${result.exitCode}\nTimedOut: ${result.timedOut}\nAborted: ${result.aborted}\n\nSTDOUT:\n${stdout}\n\nSTDERR:\n${stderr}`)
          if (controller.signal.aborted || result.aborted) {
            stepRun.status = 'cancelled'
            stepRun.error = '运行已取消'
            cancelled = true
          } else if (result.timedOut) {
            stepRun.status = 'failed'
            stepRun.error = `命令执行超时（${timeoutMs} ms）`
          } else if (result.exitCode !== 0) {
            stepRun.status = 'failed'
            stepRun.error = `命令退出码为 ${result.exitCode}`
          } else {
            stepRun.status = 'passed'
          }
        } else {
          const cacheRef = {
            bizlineId: run.bizlineId,
            version: run.version,
            stepId: stepDef.id,
            fingerprint: stepFingerprint(stepDef),
          }
          let handled = false
          let replayFailure = null
          const cached = await readScriptCache(workspaceDir, cacheRef).catch(() => null)
          if (cached) {
            try {
              const result = await runActionScript({
                workspaceDir,
                actions: cached.actions,
                options: {
                  ...cached.options,
                  ...(runConfig?.environment?.baseUrl && !cached.options?.baseURL
                    ? { baseURL: String(runConfig.environment.baseUrl).replace(/\/+$/, '') }
                    : {}),
                },
                signal: controller.signal,
                runId: run.id,
              })
              stepRun.status = 'passed'
              stepRun.summary = cached.summary || result.summary
              stepRun.details = `动作脚本缓存回放通过（${result.actionCount} 个动作 / ${result.checkCount} 个校验）`
              stepRun.output = (result.evidence || []).join('\n').slice(0, 20000)
              stepRun.evidenceFile = await writeRunEvidence(workspaceDir, run.id, `${String(i + 1).padStart(2, '0')}-${stepRun.stepId}.md`,
                `# 动作脚本缓存回放\n\n## 缓存信息\n\n- 业务线：${run.bizlineId}\n- 版本：v${run.version}\n- 步骤：${stepRun.stepId}（${stepRun.title}）\n- 动作数：${cached.actions.length}\n\n## 动作清单\n\n\`\`\`json\n${JSON.stringify(cached.actions, null, 2)}\n\`\`\`\n\n## 执行证据\n\n${(result.evidence || []).join('\n')}\n`)
              stepRun.execSource = 'script_cache'
              await recordScriptCacheResult(workspaceDir, cacheRef, { passed: true, runId: run.id }).catch(() => {})
              handled = true
            } catch (error) {
              if (controller.signal.aborted) {
                stepRun.status = 'cancelled'
                stepRun.error = '运行已取消'
                cancelled = true
                handled = true
              } else {
                replayFailure = error
                await recordScriptCacheResult(workspaceDir, cacheRef, { passed: false, runId: run.id }).catch(() => {})
              }
            }
          }
          if (!handled) {
            const handle = await ensureSession()
            let contextBlock = buildStepContextBlock({
              bizline: bizlineMeta ? { ...bizlineMeta, name: bizlineMeta.name || run.bizlineName, domain: bizlineMeta.domain || run.domain } : { name: run.bizlineName, domain: run.domain },
              step: stepDef, config: runConfig, workspaceDir,
            })
            if (replayFailure) {
              contextBlock += `\n【缓存动作脚本回放失败】${String(replayFailure.message || replayFailure).slice(0, 500)}\n请重新生成动作脚本或定位问题，通过后会覆盖缓存。`
            }
            const prompt = buildStepPrompt({ bizline: { name: run.bizlineName, domain: run.domain }, step: stepDef, version: run.version, workspaceDir, contextBlock })
            const sessionId = handle.agent.id
            setActionCaptureContext(sessionId, { ...cacheRef, runId: run.id })
            try {
              const { reply, toolCalls } = await runAgentTurn(ctx, handle.agent, prompt, controller.signal)
              stepRun.sessionId = sessionId
              stepRun.output = reply.slice(0, 20000)
              stepRun.evidenceFile = await writeRunEvidence(workspaceDir, run.id, `${String(i + 1).padStart(2, '0')}-${stepRun.stepId}.md`,
                `# 步骤提示词\n\n${prompt}\n\n# 模型回复\n\n${reply}\n\n# 工具调用\n\n${(toolCalls || []).join('\n') || '（无）'}`)
              if (controller.signal.aborted) {
                stepRun.status = 'cancelled'
                stepRun.error = '运行已取消'
                cancelled = true
                clearActionCapture(sessionId)
              } else {
                const parsed = parseStepResult(reply)
                stepRun.status = parsed.passed ? 'passed' : 'failed'
                stepRun.summary = parsed.summary
                stepRun.details = parsed.details
                if (!parsed.passed) {
                  stepRun.error = parsed.summary || (parsed.parseError ? '无法解析步骤结论' : '步骤判定失败')
                  if (parsed.details) stepRun.error = `${stepRun.error}：${parsed.details.slice(0, 500)}`
                  clearActionCapture(sessionId)
                } else {
                  const pending = takePendingActionScript(sessionId)
                  if (pending?.actions?.length) {
                    await writeScriptCache(workspaceDir, cacheRef, {
                      stepTitle: stepRun.title,
                      summary: pending.summary || parsed.summary || '',
                      actions: pending.actions,
                      options: pending.options || {},
                      runId: run.id,
                    }).catch(() => {})
                    stepRun.cacheSaved = true
                  } else if (replayFailure) {
                    await deleteScriptCache(workspaceDir, cacheRef).catch(() => {})
                  }
                }
              }
            } catch (error) {
              clearActionCapture(sessionId)
              throw error
            }
          }
        }
      } catch (error) {
        const aborted = controller.signal.aborted || error?.name === 'AbortError'
        stepRun.status = aborted ? 'cancelled' : 'failed'
        stepRun.error = aborted ? '运行已取消' : String(error?.message ?? error)
        if (aborted) cancelled = true
      }
      stepRun.finishedAt = new Date().toISOString()
      stepRun.durationMs = Date.now() - startedMs
      await save()
      if (stepRun.status === 'failed' || stepRun.status === 'cancelled') {
        if (cancelled) break
        break
      }
    }

    const failedStep = run.steps.find(s => s.status === 'failed')
    const cancelledStep = run.steps.find(s => s.status === 'cancelled')
    if (cancelled || controller.signal.aborted || cancelledStep) {
      run.status = 'cancelled'
      run.summary = '运行已取消'
    } else if (failedStep) {
      run.status = 'failed'
      run.summary = `步骤「${failedStep.title}」失败：${failedStep.error || '未知原因'}`
    } else {
      run.status = 'passed'
      run.summary = `全部 ${run.steps.length} 个步骤通过`
    }
    run.finishedAt = new Date().toISOString()
    run.currentStepIndex = run.steps.length
    await writeRunReport(workspaceDir, run)
    await save()
    await updateLastRun(workspaceDir, run.bizlineId, {
      runId: run.id, status: run.status, version: run.version, startedAt: run.startedAt, finishedAt: run.finishedAt, summary: run.summary,
    })

    if (run.status === 'failed' && failedStep) {
      const healEnabled = project.settings?.healEnabled !== false && Number(project.settings?.maxHealPerRun ?? 1) > 0
      if (healEnabled) {
        run.heal = { status: 'running', stepId: failedStep.stepId, startedAt: new Date().toISOString() }
        await save()
        const failedIndex = run.steps.findIndex(s => s.stepId === failedStep.stepId)
        analyzeFailure(ctx, workspaceDir, run.id, failedIndex, modelSelection).catch(() => {})
      } else {
        run.heal = { status: 'skipped', reason: '项目配置已关闭自愈分析' }
        await save()
      }
    }
  } catch (error) {
    run.status = 'error'
    run.summary = `运行内部错误：${error?.message ?? error}`
    run.finishedAt = new Date().toISOString()
    try {
      await writeRunReport(workspaceDir, run)
      await save()
      await updateLastRun(workspaceDir, run.bizlineId, {
        runId: run.id, status: 'error', version: run.version, startedAt: run.startedAt, finishedAt: run.finishedAt, summary: run.summary,
      })
    } catch { /* ignore */ }
  } finally {
    if (sessionHandle) {
      try { await sessionHandle.dispose() } catch { /* ignore */ }
      runtime.sessionHandle = null
    }
    activeRuns.delete(run.id)
    if (workspaceActiveRun.get(workspaceDir) === run.id) workspaceActiveRun.delete(workspaceDir)
  }
  return run
}

export async function cancelRun(ctx, workspaceDir, runId) {
  const run = await readRun(workspaceDir, runId)
  if (TERMINAL.has(run.status)) return { ok: true, run, alreadyFinished: true }
  const runtime = activeRuns.get(runId)
  if (!runtime) return { ok: false, message: '运行不在当前进程中或已结束', run }
  runtime.controller.abort()
  try { runtime.sessionHandle?.agent?.cancel?.({ kind: 'user' }) } catch { /* ignore */ }
  return { ok: true, run, cancelRequested: true }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export async function waitForRun(ctx, workspaceDir, runId, options = {}) {
  const timeoutMs = Math.max(0, Number(options.timeoutMs ?? 30000))
  const signal = options.signal
  const runtime = activeRuns.get(runId)
  const deadline = Date.now() + timeoutMs
  while (true) {
    if (signal?.aborted) throw abortError()
    const run = await readRun(workspaceDir, runId)
    if (TERMINAL.has(run.status)) return { finished: true, run }
    if (Date.now() >= deadline) return { finished: false, run }
    const remaining = Math.min(500, Math.max(50, deadline - Date.now()))
    if (runtime?.promise && timeoutMs > 0) {
      await Promise.race([runtime.promise.then(() => {}).catch(() => {}), sleep(remaining)])
    } else {
      await sleep(remaining)
    }
  }
}

function mergeHealChanges(step, changes) {
  const allowed = ['title', 'goal', 'description', 'expected', 'menu_name', 'entry_name', 'button_name']
  const next = { ...step }
  for (const field of allowed) {
    if (changes[field] !== undefined && changes[field] !== null) next[field] = String(changes[field])
  }
  if (changes.exec && typeof changes.exec === 'object') {
    const kind = changes.exec.kind === 'terminal' ? 'terminal' : 'session'
    const exec = { kind }
    const command = changes.exec.command !== undefined ? String(changes.exec.command ?? '').trim() : (step.exec?.command || '')
    if (command) exec.command = command
    const timeoutMs = Number(changes.exec.timeoutMs)
    if (Number.isFinite(timeoutMs) && timeoutMs > 0) exec.timeoutMs = timeoutMs
    next.exec = exec
  }
  return next
}

async function analyzeFailure(ctx, workspaceDir, runId, failedIndex, modelSelection) {
  const setHeal = async (heal, regenerateReport = true) => {
    const updated = await patchRun(workspaceDir, runId, (run) => {
      run.heal = heal
      return run
    })
    if (regenerateReport) {
      try {
        await writeRunReport(workspaceDir, updated)
        await saveRunRecord(workspaceDir, updated)
      } catch { /* ignore */ }
    }
    return updated
  }
  try {
    const run = await readRun(workspaceDir, runId)
    const stepRun = run.steps[failedIndex]
    if (!stepRun) return setHeal({ status: 'skipped', reason: '未找到失败步骤记录' })
    const meta = await getBizline(workspaceDir, run.bizlineId)
    const ms = resolveModelSelection(ctx, modelSelection)
    if (!ms) return setHeal({ status: 'skipped', reason: '未配置可用模型，跳过自愈分析' })
    if (meta.latestVersion !== run.version) {
      return setHeal({ status: 'skipped', reason: `业务线已有更新版本 v${meta.latestVersion}，跳过自动生成` })
    }
    const version = await readVersion(workspaceDir, run.bizlineId, run.version)
    const failedStep = version.steps.find(s => s.id === stepRun.stepId) || version.steps[failedIndex]
    if (!failedStep) return setHeal({ status: 'skipped', reason: '版本中未找到失败步骤' })
    const healConfig = await loadRunConfig(workspaceDir).catch(() => null)
    const prompt = buildHealPrompt({ bizline: meta, version, failedStep, stepResult: stepRun, workspaceDir, environment: healConfig?.environment || null })
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir, prompt, modelSelection: ms })
    const parsed = extractJson(reply)
    if (!parsed || typeof parsed.verdict !== 'string') {
      return setHeal({ status: 'failed', error: '模型未返回可解析的自愈分析 JSON', raw: String(reply || '').slice(0, 1000) })
    }
    const verdict = ['step_outdated', 'product_bug', 'environment_issue', 'unknown'].includes(parsed.verdict) ? parsed.verdict : 'unknown'
    const summary = typeof parsed.summary === 'string' ? parsed.summary : ''
    const rationale = typeof parsed.rationale === 'string' ? parsed.rationale : ''
    if (verdict !== 'step_outdated') {
      return setHeal({ status: 'diagnosed', verdict, summary, rationale, finishedAt: new Date().toISOString() })
    }
    const changes = parsed.changes && typeof parsed.changes === 'object' ? parsed.changes : null
    if (!changes) {
      return setHeal({ status: 'diagnosed', verdict, summary, rationale, reason: '判定为步骤过时但未给出修改内容', finishedAt: new Date().toISOString() })
    }
    const weakens = parsed.weakensAssertion === true
      || Boolean(failedStep.expected && typeof changes.expected === 'string' && !changes.expected.trim())
    if (weakens) {
      return setHeal({ status: 'rejected', verdict, summary, rationale, reason: '建议弱化了验收标准，已拒绝生成新版本', finishedAt: new Date().toISOString() })
    }
    const nextStep = mergeHealChanges(failedStep, changes)
    const nextSteps = version.steps.map(s => (s.id === failedStep.id ? nextStep : s))
    try {
      const applied = await applySteps(workspaceDir, {
        bizlineId: meta.id,
        baseVersion: version.version,
        steps: nextSteps,
        note: `自愈建议：${summary || rationale || failedStep.title}`,
        source: 'self_heal',
        createdBy: 'self-heal',
        analysis: { runId, verdict, summary, rationale, failedStepId: failedStep.id },
      })
      return setHeal({
        status: 'proposed',
        verdict,
        summary,
        rationale,
        proposalVersion: applied.version.version,
        diffSummary: applied.summary,
        finishedAt: new Date().toISOString(),
      })
    } catch (error) {
      return setHeal({
        status: 'skipped',
        verdict,
        summary,
        rationale,
        reason: `生成待启用版本失败：${error?.message ?? error}`,
        finishedAt: new Date().toISOString(),
      })
    }
  } catch (error) {
    try {
      await setHeal({ status: 'failed', error: String(error?.message ?? error), finishedAt: new Date().toISOString() })
    } catch { /* ignore */ }
  }
}
