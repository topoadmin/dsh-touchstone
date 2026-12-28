import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './style.css'
import { apiGet, apiPost } from './api.js'
import { ConfigPanel } from './config.jsx'

const PANEL_ID = 'touchstone'
const WS_STORAGE_KEY = 'dsh-touchstone.workspaceId'

const STATUS_LABEL = {
  pending: '待执行', running: '执行中', passed: '通过', failed: '失败', cancelled: '已取消', error: '错误', skipped: '已跳过',
}
const VERSION_STATUS_LABEL = { active: '生效中', proposed: '待启用', archived: '已归档', dismissed: '已忽略' }
const SOURCE_LABEL = { manual: '手工编辑', chat: '聊天修改', self_heal: '自愈建议', git: 'Git 影响调整', import: '导入', menu_sync: '菜单同步', ai_rewrite: 'AI 改写' }
const CHANNEL_LABEL = { session: 'dsh 会话', terminal: 'dsh 终端' }
const STAGE_LABEL = { prepare: '数据准备', check: '前置检查', test: '业务测试' }
const TOOL_TITLES = {
  touchstone_project_status: '试金石 · 项目概览',
  touchstone_bizline_list: '试金石 · 业务线列表',
  touchstone_bizline_get: '试金石 · 读取业务线',
  touchstone_bizline_create: '试金石 · 新建业务线',
  touchstone_bizline_apply_steps: '试金石 · 生成待启用版本',
  touchstone_bizline_versions: '试金石 · 版本历史',
  touchstone_run_start: '试金石 · 发起运行',
  touchstone_run_get: '试金石 · 运行详情',
  touchstone_run_list: '试金石 · 运行列表',
  touchstone_run_cancel: '试金石 · 取消运行',
  touchstone_run_wait: '试金石 · 等待运行',
  touchstone_heal_proposals: '试金石 · 待启用版本',
  touchstone_git_sync: '试金石 · Git 影响同步',
  touchstone_config_summary: '试金石 · 项目配置概览',
  touchstone_environment_list: '试金石 · 被测地址',
  touchstone_account_list: '试金石 · 测试账号本',
  touchstone_material_list: '试金石 · 测试素材库',
  touchstone_menu_list: '试金石 · 项目菜单',
  touchstone_rule_list: '试金石 · 项目规则',
  touchstone_run_actions: '试金石 · 执行步骤动作',
}

function statusClass(status) {
  if (status === 'passed' || status === 'active' || status === 'ok') return 'ok'
  if (status === 'failed' || status === 'error' || status === 'rejected') return 'err'
  if (status === 'running' || status === 'proposed' || status === 'pending' || status === 'skipped') return 'warn'
  return ''
}

function fmtTime(iso) {
  if (!iso) return '-'
  try { return new Date(iso).toLocaleString() } catch { return iso }
}

function fmtRate(v) {
  const n = Number(v)
  if (!Number.isFinite(n)) return '0'
  const r = Math.round(n * 1000) / 10
  return Number.isInteger(r) ? String(r) : r.toFixed(1)
}

function clone(value) {
  return typeof structuredClone === 'function' ? structuredClone(value) : JSON.parse(JSON.stringify(value))
}

function Badge({ children, tone }) {
  return <span className={`ts-chip ${tone || ''}`}>{children}</span>
}

const RUN_STATUS_LABELS = { passed: '通过', failed: '失败', pending: '待测', skipped: '跳过', running: '执行中', cancelling: '中断中', cancelled: '已中断' }

function runStatusTone(status) {
  const s = String(status || '').toLowerCase()
  if (['passed', 'pass', 'success', 'ok'].includes(s)) return 'passed'
  if (['failed', 'fail', 'error'].includes(s)) return 'failed'
  if (['skipped', 'skip'].includes(s)) return 'skipped'
  if (s === 'running') return 'running'
  if (s === 'cancelling') return 'cancelling'
  if (s === 'cancelled' || s === 'canceled') return 'cancelled'
  return 'pending'
}

function cardBorderTone(status) {
  const tone = runStatusTone(status)
  return tone === 'passed' || tone === 'failed' || tone === 'skipped' ? tone : 'pending'
}

function StatusPill({ status }) {
  if (String(status || '').toLowerCase() === 'waiting_relay') {
    return <span className="ts-status is-running">等待发送</span>
  }
  const tone = runStatusTone(status)
  const label = tone === 'cancelling' ? '中断中' : (RUN_STATUS_LABELS[tone] || tone)
  return <span className={`ts-status is-${tone}`}>{label}</span>
}

function ToolCard(props) {
  const block = props.block || {}
  let argsText = ''
  try { argsText = block.argsRaw || (block.call && block.call.argsRaw) || '' } catch { argsText = '' }
  const parts = []
  for (const item of block.content || []) {
    if (item && item.type === 'text') parts.push(item.text)
    else parts.push(JSON.stringify(item))
  }
  const resultText = parts.join('\n')
  const title = TOOL_TITLES[props.toolName] || `试金石工具 · ${props.toolName || ''}`
  let summary = ''
  if (props.toolName === 'touchstone_bizline_apply_steps' && resultText) {
    try {
      const parsed = JSON.parse(resultText)
      summary = parsed.message || parsed.diffSummary || ''
    } catch { /* ignore */ }
  }
  return (
    <div className="ts-tool-card" data-touchstone-card="tool">
      <div className="ts-tool-card-title">{title}</div>
      <div className="ts-tool-card-meta">阶段：{props.phase || 'unknown'}{summary ? ` · ${summary}` : ''}</div>
      {argsText ? <div className="ts-tool-card-body">入参：{argsText.length > 500 ? `${argsText.slice(0, 500)}…` : argsText}</div> : null}
      {resultText ? <pre className="ts-pre">{resultText.length > 4000 ? `${resultText.slice(0, 4000)}…` : resultText}</pre> : null}
    </div>
  )
}

function DiffView({ diff, summary }) {
  if (!diff) return null
  const unchanged = !diff.changed
  return (
    <div className="ts-small">
      <div><strong>差异摘要：</strong>{summary || (unchanged ? '无步骤变化' : '')}</div>
      {diff.added?.length ? <div className="ts-diff-added">新增：{diff.added.map(s => s.title).join('、')}</div> : null}
      {diff.removed?.length ? <div className="ts-diff-removed">删除：{diff.removed.map(s => s.title).join('、')}</div> : null}
      {diff.modified?.length ? <div className="ts-diff-modified">修改：{diff.modified.map(s => `${s.title}（${s.fields.join('、')}）`).join('；')}</div> : null}
      {diff.reordered ? <div className="ts-warn">调整了步骤顺序</div> : null}
    </div>
  )
}

function StepList({ steps, materials = [] }) {
  if (!steps?.length) return <div className="ts-empty">暂无步骤</div>
  const matName = (id) => materials.find(m => m.id === id)?.name || id
  return (
    <div>
      {steps.map((step, index) => (
        <div className="ts-step" key={step.id || index}>
          <div className="ts-step-head">
            <span className="ts-step-title">{index + 1}. {step.title}</span>
            <Badge>{CHANNEL_LABEL[step.exec?.kind] || 'dsh 会话'}</Badge>
            <Badge>{STAGE_LABEL[step.stage] || step.stage || '业务测试'}</Badge>
            <span className="ts-muted ts-mono">{step.id}</span>
          </div>
          <dl className="ts-step-grid">
            {step.goal ? <><dt>目标</dt><dd>{step.goal}</dd></> : null}
            {step.description ? <><dt>操作说明</dt><dd>{step.description}</dd></> : null}
            {step.expected ? <><dt>验收标准</dt><dd>{step.expected}</dd></> : null}
            {(step.menu_name || step.entry_name || step.button_name) ? (
              <><dt>入口线索</dt><dd>{[step.menu_name && `菜单：${step.menu_name}`, step.entry_name && `入口：${step.entry_name}`, step.button_name && `按钮：${step.button_name}`].filter(Boolean).join('；')}</dd></>
            ) : null}
            {step.page_path ? <><dt>页面地址</dt><dd className="ts-mono">{step.page_path}</dd></> : null}
            {step.material_ids?.length ? <><dt>绑定素材</dt><dd>{step.material_ids.map(matName).join('、')}</dd></> : null}
            {step.exec?.kind === 'terminal' || step.exec?.command ? <><dt>终端命令</dt><dd className="ts-mono">{step.exec.command || '（未填写）'}</dd></> : null}
          </dl>
        </div>
      ))}
    </div>
  )
}

function StepEditor({ steps, onChange, materials = [], menuItems = [] }) {
  const patchStep = (index, patch) => {
    const next = clone(steps)
    next[index] = { ...next[index], ...patch }
    onChange(next)
  }
  const patchExec = (index, patch) => {
    const next = clone(steps)
    const current = next[index].exec && typeof next[index].exec === 'object' ? next[index].exec : { kind: 'session' }
    next[index].exec = { ...current, ...patch }
    onChange(next)
  }
  const move = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= steps.length) return
    const next = clone(steps)
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    onChange(next)
  }
  const remove = (index) => { const next = clone(steps); next.splice(index, 1); onChange(next) }
  const add = () => onChange([...clone(steps), { title: `步骤 ${steps.length + 1}`, goal: '', description: '', expected: '', stage: 'test', page_path: '', material_ids: [], exec: { kind: 'session' } }])

  return (
    <div>
      {steps.map((step, index) => {
        const kind = step.exec?.kind === 'terminal' ? 'terminal' : 'session'
        return (
          <div className="ts-step" key={step.id || index}>
            <div className="ts-step-head" style={{ marginBottom: 8 }}>
              <span className="ts-step-title">步骤 {index + 1}</span>
              {step.id ? <span className="ts-muted ts-mono">{step.id}</span> : <Badge tone="info">新增步骤</Badge>}
              <span style={{ flex: 1 }} />
              <button className="ts-btn small" onClick={() => move(index, -1)} disabled={index === 0}>上移</button>
              <button className="ts-btn small" onClick={() => move(index, 1)} disabled={index === steps.length - 1}>下移</button>
              <button className="ts-btn small danger" onClick={() => remove(index)} disabled={steps.length <= 1}>删除</button>
            </div>
            <div className="ts-form-grid">
              <label>标题</label>
              <input className="ts-input" value={step.title || ''} onChange={e => patchStep(index, { title: e.target.value })} />
              <label>目标</label>
              <textarea className="ts-textarea" value={step.goal || ''} onChange={e => patchStep(index, { goal: e.target.value })} placeholder="这一步要完成/验证什么（业务语言）" />
              <label>操作说明</label>
              <textarea className="ts-textarea" value={step.description || ''} onChange={e => patchStep(index, { description: e.target.value })} />
              <label>验收标准</label>
              <textarea className="ts-textarea" value={step.expected || ''} onChange={e => patchStep(index, { expected: e.target.value })} placeholder="可观察的业务结果，不要写死提示原文" />
              <label>阶段</label>
              <select className="ts-select" value={step.stage || 'test'} onChange={e => patchStep(index, { stage: e.target.value })}>
                <option value="prepare">数据准备（prepare）</option>
                <option value="check">前置检查（check）</option>
                <option value="test">业务测试（test）</option>
              </select>
              <label>执行通道</label>
              <select className="ts-select" value={kind} onChange={e => patchExec(index, { kind: e.target.value })}>
                <option value="session">dsh 会话</option>
                <option value="terminal">dsh 终端</option>
              </select>
              <label>{kind === 'terminal' ? '执行命令 *' : '参考命令'}</label>
              <input className="ts-input ts-mono" value={step.exec?.command || ''} onChange={e => patchExec(index, { command: e.target.value })} placeholder={kind === 'terminal' ? '例如 npm test 或 echo ok' : '可选；终端步骤必填'} />
              <label>菜单 / 入口 / 按钮</label>
              <div className="ts-row">
                <input className="ts-input" style={{ flex: 1, minWidth: 90 }} placeholder="菜单名" value={step.menu_name || ''} onChange={e => patchStep(index, { menu_name: e.target.value })} />
                <input className="ts-input" style={{ flex: 1, minWidth: 90 }} placeholder="入口名" value={step.entry_name || ''} onChange={e => patchStep(index, { entry_name: e.target.value })} />
                <input className="ts-input" style={{ flex: 1, minWidth: 90 }} placeholder="按钮名" value={step.button_name || ''} onChange={e => patchStep(index, { button_name: e.target.value })} />
              </div>
              <label>页面地址</label>
              <div className="ts-row">
                <input className="ts-input ts-mono" style={{ flex: 1, minWidth: 140 }} placeholder="/system/auth/dept" value={step.page_path || ''} onChange={e => patchStep(index, { page_path: e.target.value })} />
                <select className="ts-select" style={{ maxWidth: 320 }} value="" onChange={e => { if (e.target.value) patchStep(index, { page_path: e.target.value }) }}>
                  <option value="">从项目菜单选择…</option>
                  {menuItems.map(m => <option key={m.id} value={m.routePath}>{m.menuChain || m.name} → {m.routePath}</option>)}
                </select>
              </div>
              <label>绑定素材</label>
              <select className="ts-select" multiple size={Math.min(6, Math.max(2, materials.length || 2))} value={step.material_ids || []} onChange={e => patchStep(index, { material_ids: [...e.target.selectedOptions].map(o => o.value) })}>
                {materials.map(m => <option key={m.id} value={m.id}>{m.name}（{m.fileName}）</option>)}
              </select>
            </div>
          </div>
        )
      })}
      <div className="ts-space-top"><button className="ts-btn" onClick={add}>+ 添加步骤</button></div>
    </div>
  )
}

function NewBizlineForm({ onSubmit, onCancel, busy }) {
  const [name, setName] = useState('')
  const [domain, setDomain] = useState('')
  const [description, setDescription] = useState('')
  return (
    <div className="ts-card">
      <h3 className="ts-card-title">新建业务线</h3>
      <div className="ts-form-grid">
        <label>名称 *</label>
        <input className="ts-input" value={name} onChange={e => setName(e.target.value)} placeholder="例如 订单管理" />
        <label>所属域</label>
        <input className="ts-input" value={domain} onChange={e => setDomain(e.target.value)} placeholder="默认：未分组" />
        <label>说明</label>
        <textarea className="ts-textarea" value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <div className="ts-row ts-space-top">
        <button className="ts-btn primary" disabled={busy || !name.trim()} onClick={() => onSubmit({ name: name.trim(), domain: domain.trim(), description: description.trim() })}>创建</button>
        <button className="ts-btn" onClick={onCancel}>取消</button>
        <span className="ts-muted">创建后会生成初始版本 v1（直接生效），随后可编辑步骤或让 AI 修改。</span>
      </div>
    </div>
  )
}

function MetaEditor({ meta, domains = [], busyKey, onSave, onCancel }) {
  const [draft, setDraft] = useState(null)
  useEffect(() => {
    setDraft({
      code: meta?.code || '', name: meta?.name || '', domain: meta?.domain || '', domainCode: meta?.domainCode || '',
      description: meta?.description || '', dependencies: meta?.dependencies || '', criteria: meta?.criteria || '',
      cleanup: meta?.cleanup || '', enabled: meta?.enabled !== false, sortOrder: meta?.sortOrder ?? 0,
      prerequisites: Array.isArray(meta?.prerequisites) ? clone(meta.prerequisites) : [],
    })
  }, [meta?.id])
  if (!draft) return null
  const setPrereq = (idx, patch) => { const next = clone(draft.prerequisites); next[idx] = { ...next[idx], ...patch }; setDraft({ ...draft, prerequisites: next }) }
  const setWhere = (idx, patch) => { const next = clone(draft.prerequisites); next[idx] = { ...next[idx], where_to_add: { ...(next[idx].where_to_add || {}), ...patch } }; setDraft({ ...draft, prerequisites: next }) }
  return (
    <div className="ts-detail">
      <h2 style={{ margin: 0, fontSize: 17 }}>编辑业务线元信息 · {draft.name}</h2>
      <div className="ts-card">
        <div className="ts-form-grid">
          <label>编号</label><input className="ts-input" value={draft.code} onChange={e => setDraft({ ...draft, code: e.target.value })} placeholder="例如 R01" />
          <label>名称 *</label><input className="ts-input" value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} />
          <label>所属域</label>
          <div className="ts-row">
            <input className="ts-input" style={{ flex: 1 }} value={draft.domain} onChange={e => setDraft({ ...draft, domain: e.target.value })} placeholder="例如 用户与权限（系统管理）" />
            {domains.length ? <select className="ts-select" value={draft.domainCode || ''} onChange={e => { const d = domains.find(x => x.code === e.target.value); setDraft({ ...draft, domainCode: e.target.value, ...(d ? { domain: d.name } : {}) }) }}>
              <option value="">选择业务域…</option>
              {domains.map(d => <option key={d.id} value={d.code}>{d.code} {d.name}</option>)}
            </select> : null}
          </div>
          <label>排序</label><input className="ts-input" type="number" value={draft.sortOrder} onChange={e => setDraft({ ...draft, sortOrder: Number(e.target.value) })} />
          <label>启用</label><input type="checkbox" checked={draft.enabled} onChange={e => setDraft({ ...draft, enabled: e.target.checked })} />
          <label>说明</label><textarea className="ts-textarea" value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} />
          <label>走通判据</label><textarea className="ts-textarea" value={draft.criteria} onChange={e => setDraft({ ...draft, criteria: e.target.value })} />
          <label>前置依赖</label><textarea className="ts-textarea" value={draft.dependencies} onChange={e => setDraft({ ...draft, dependencies: e.target.value })} />
          <label>清理约定</label><textarea className="ts-textarea" value={draft.cleanup} onChange={e => setDraft({ ...draft, cleanup: e.target.value })} />
        </div>
        <div className="ts-space-top">
          <div className="ts-row"><strong>前置数据声明</strong><span style={{ flex: 1 }} /><button className="ts-btn small" onClick={() => setDraft({ ...draft, prerequisites: [...draft.prerequisites, { key: '', label: '', kind: 'data', strategy: 'check', required: true, where_to_add: { page_path: '', menu_name: '', hint: '' } }] })}>+ 添加前置数据</button></div>
          {draft.prerequisites.map((p, idx) => (
            <div className="ts-row ts-space-top" key={idx} style={{ alignItems: 'flex-start' }}>
              <input className="ts-input" style={{ width: 110 }} placeholder="key" value={p.key || ''} onChange={e => setPrereq(idx, { key: e.target.value })} />
              <input className="ts-input" style={{ flex: 1, minWidth: 160 }} placeholder="label（业务描述）" value={p.label || ''} onChange={e => setPrereq(idx, { label: e.target.value })} />
              <select className="ts-select" style={{ width: 100 }} value={p.strategy || 'check'} onChange={e => setPrereq(idx, { strategy: e.target.value })}>
                <option value="check">检查</option><option value="prepare">准备</option>
              </select>
              <input className="ts-input" style={{ width: 120 }} placeholder="位置 page_path" value={p.where_to_add?.page_path || ''} onChange={e => setWhere(idx, { page_path: e.target.value })} />
              <input className="ts-input" style={{ width: 120 }} placeholder="菜单名" value={p.where_to_add?.menu_name || ''} onChange={e => setWhere(idx, { menu_name: e.target.value })} />
              <label className="ts-small"><input type="checkbox" checked={p.required !== false} onChange={e => setPrereq(idx, { required: e.target.checked })} /> 必须</label>
              <button className="ts-btn small danger" onClick={() => setDraft({ ...draft, prerequisites: draft.prerequisites.filter((_, i) => i !== idx) })}>删除</button>
            </div>
          ))}
          <div className="ts-muted ts-small ts-space-top">数据准备/前置检查步骤的 data_meta.provides/checks 引用的 key 必须在此声明。</div>
        </div>
        <div className="ts-row ts-space-top">
          <button className="ts-btn primary" disabled={busyKey === 'save-meta'} onClick={() => onSave(draft)}>保存</button>
          <button className="ts-btn" onClick={onCancel}>取消</button>
        </div>
      </div>
    </div>
  )
}

function RunDetailModal({ workspaceId, runId, onClose, onCancel, onActivate }) {
  const [run, setRun] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      const data = await apiGet('/api/touchstone/run', { workspaceId, id: runId })
      setRun(data.run)
      setError('')
    } catch (e) { setError(String(e.message || e)) }
  }, [workspaceId, runId])
  useEffect(() => {
    load()
    const timer = setInterval(() => { if (!run || ['running'].includes(run.status)) load() }, 1500)
    return () => clearInterval(timer)
  }, [load, run?.status])

  if (!run) {
    return (
      <div className="ts-modal-backdrop" onClick={onClose}>
        <div className="ts-modal" onClick={e => e.stopPropagation()}>
          <div className="ts-row"><strong>运行详情</strong><span style={{ flex: 1 }} /><button className="ts-btn" onClick={onClose}>关闭</button></div>
          {error ? <div className="ts-err ts-space-top">{error}</div> : <div className="ts-muted ts-space-top">加载中…</div>}
        </div>
      </div>
    )
  }
  const heal = run.heal
  return (
    <div className="ts-modal-backdrop" onClick={onClose}>
      <div className="ts-modal" onClick={e => e.stopPropagation()}>
        <div className="ts-row">
          <strong>{run.bizlineName} · v{run.version}</strong>
          {/* run header */}
          <Badge tone={statusClass(run.status)}>{STATUS_LABEL[run.status] || run.status}</Badge>
          <span className="ts-muted">{fmtTime(run.startedAt)} → {fmtTime(run.finishedAt)}</span>
          <span style={{ flex: 1 }} />
          {run.status === 'running' ? <button className="ts-btn danger small" onClick={() => onCancel(run.id)}>取消运行</button> : null}
          {run.reportPath ? <button className="ts-btn small" onClick={() => window.open(`/api/touchstone/run/report?workspaceId=${encodeURIComponent(workspaceId)}&id=${encodeURIComponent(run.id)}`, '_blank')}>打开报告</button> : null}
          <button className="ts-btn small" onClick={onClose}>关闭</button>
        </div>
        <div className="ts-muted ts-space-top">运行 ID：<span className="ts-mono">{run.id}</span>{run.summary ? ` · ${run.summary}` : ''}</div>
        {error ? <div className="ts-err">{error}</div> : null}
        <div className="ts-space-top">
          {run.steps.map((step, index) => (
            <div className="ts-step" key={step.stepId || index}>
              <div className="ts-step-head">
                <span className="ts-step-title">{index + 1}. {step.title}</span>
                <Badge>{CHANNEL_LABEL[step.channel] || step.channel}</Badge>
                <Badge tone={statusClass(step.status)}>{STATUS_LABEL[step.status] || step.status}</Badge>
                {step.durationMs != null ? <span className="ts-muted">{step.durationMs} ms</span> : null}
                {step.exitCode != null ? <span className="ts-muted">退出码 {step.exitCode}</span> : null}
              </div>
              {step.error ? <div className="ts-err ts-space-top">{step.error}</div> : null}
              {step.output ? (
                <details className="ts-space-top">
                  <summary className="ts-small">查看输出 / 证据</summary>
                  <pre className="ts-pre">{step.output}</pre>
                </details>
              ) : null}
            </div>
          ))}
        </div>
        {heal ? (
          <div className="ts-card">
            <h3 className="ts-card-title">失败分析与自愈</h3>
            <div className="ts-row">
              <Badge tone={statusClass(heal.status)}>{heal.status}</Badge>
              {heal.verdict ? <Badge>{heal.verdict}</Badge> : null}
              {heal.proposalVersion ? <Badge tone="info">已生成待启用版本 v{heal.proposalVersion}</Badge> : null}
            </div>
            {heal.summary ? <div className="ts-space-top">{heal.summary}</div> : null}
            {heal.rationale ? <div className="ts-muted ts-space-top">依据：{heal.rationale}</div> : null}
            {heal.reason ? <div className="ts-muted ts-space-top">{heal.reason}</div> : null}
            {heal.error ? <div className="ts-err ts-space-top">{heal.error}</div> : null}
            {heal.proposalVersion ? (
              <div className="ts-row ts-space-top">
                <button className="ts-btn primary small" onClick={() => onActivate(run.bizlineId, heal.proposalVersion)}>设为生效 v{heal.proposalVersion}</button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function DetailDrawer({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="ts-drawer-root" role="dialog" aria-modal="true" aria-label={title}>
      <div className="ts-drawer-mask" onClick={onClose} />
      <div className="ts-drawer-panel">
        <div className="ts-drawer-head">
          <strong className="ts-drawer-title">{title}</strong>
          <span style={{ flex: 1 }} />
          <button className="ts-drawer-close" aria-label="关闭" onClick={onClose}>×</button>
        </div>
        <div className="ts-drawer-body">{children}</div>
      </div>
    </div>
  )
}

function BizlineDetail(props) {
  const {
    detail, viewedVersion, editing, draftSteps, editNote, busyKey, materials = [], menuItems = [], rewritePreview = null,
    onRefresh, onEditStart, onEditCancel, onDraftChange, onNoteChange, onSaveSteps,
    onActivate, onDismiss, onRun, onViewVersion, onViewActive, onOpenRun, onOpenChat, onClearImpact,
    onToggleEnabled, onDeleteBizline, onEditMeta, onStartRewrite, onApplyRewrite, onCancelRewrite,
  } = props
  if (!detail) {
    return (
      <div className="ts-detail">
        <div className="ts-empty">加载业务线详情中…</div>
      </div>
    )
  }
  const { bizline, activeVersionData, latestVersionData, versions, runs } = detail
  const hasProposed = latestVersionData && latestVersionData.version !== bizline.activeVersion && latestVersionData.status === 'proposed'
  const viewing = viewedVersion?.version || activeVersionData
  const viewingIsActive = viewing && viewing.version === bizline.activeVersion
  const displaySteps = editing ? draftSteps : (viewing?.steps || [])

  return (
    <div className="ts-detail">
      <div className="ts-row">
        <h2 style={{ margin: 0, fontSize: 17 }}>{bizline.name}</h2>
        {bizline.code ? <Badge>{bizline.code}</Badge> : null}
        <Badge>{bizline.domain || '未分组'}</Badge>
        <Badge tone="ok">生效 v{bizline.activeVersion}</Badge>
        {bizline.latestVersion !== bizline.activeVersion ? <Badge tone="warn">最新 v{bizline.latestVersion}</Badge> : null}
        {bizline.enabled === false ? <Badge tone="warn">已停用</Badge> : null}
        {bizline.impacted ? <Badge tone="warn">有代码改动</Badge> : null}
        <span style={{ flex: 1 }} />
        <button className="ts-btn primary small" disabled={busyKey === 'run' || bizline.enabled === false} onClick={() => onRun(bizline.id, bizline.activeVersion)}>发起运行（生效 v{bizline.activeVersion}）</button>
        <button className="ts-btn small" onClick={() => onOpenChat(bizline)}>让 AI 修改</button>
        <button className="ts-btn small" disabled={busyKey === `rewrite-${bizline.id}`} onClick={() => onStartRewrite?.(bizline)}>{busyKey === `rewrite-${bizline.id}` ? '改写中…' : 'AI 改写步骤'}</button>
        {!editing ? <button className="ts-btn small" onClick={onEditStart}>编辑步骤</button> : null}
        <button className="ts-btn small" onClick={() => onEditMeta?.(bizline)}>编辑元信息</button>
        <button className="ts-btn small" onClick={() => onToggleEnabled?.(bizline)}>{bizline.enabled === false ? '启用' : '停用'}</button>
        <button className="ts-btn small danger" onClick={() => onDeleteBizline?.(bizline)}>移入回收站</button>
        <button className="ts-btn small" onClick={onRefresh}>刷新</button>
      </div>
      {bizline.description ? <div className="ts-muted ts-space-top">{bizline.description}</div> : null}
      {bizline.prerequisites?.length ? (
        <div className="ts-muted ts-small ts-space-top">前置数据：{bizline.prerequisites.map(p => `${p.key}（${p.label}）`).join('；')}</div>
      ) : null}
      {rewritePreview && rewritePreview.bizlineId === bizline.id ? (
        <div className="ts-card" style={{ borderColor: 'var(--dsw-alias-state-warn-primary)' }}>
          <h3 className="ts-card-title">AI 改写预览（将生成待启用版本，不自动生效）</h3>
          {rewritePreview.summary ? <div className="ts-small">{rewritePreview.summary}</div> : null}
          <div className="ts-muted ts-small ts-space-top">差异摘要：{rewritePreview.diffSummary || '无步骤变化'}</div>
          <div className="ts-small ts-space-top">改写后步骤（{rewritePreview.steps?.length || 0} 步）：{rewritePreview.steps?.map((s, i) => `${i + 1}. ${s.title}`).join('；')}</div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary small" disabled={busyKey === 'apply-rewrite'} onClick={() => onApplyRewrite?.()}>确认并生成待启用版本</button>
            <button className="ts-btn small" onClick={() => onCancelRewrite?.()}>取消</button>
          </div>
        </div>
      ) : null}
      {bizline.impacted ? (
        <div className="ts-banner">
          <span>Git 改动影响：{bizline.impacted.reason || bizline.impacted.summary || '代码变更可能影响本条业务线'}（{String(bizline.impacted.commit || '').slice(0, 7)}）</span>
          <button className="ts-btn small" onClick={() => onClearImpact(bizline.id)}>清除标记</button>
        </div>
      ) : null}
      {hasProposed && !editing ? (
        <div className="ts-banner">
          <span>存在待启用版本 v{latestVersionData.version}（{SOURCE_LABEL[latestVersionData.source] || latestVersionData.source}）：{latestVersionData.note}</span>
          <button className="ts-btn small" onClick={() => onViewVersion(bizline.id, latestVersionData.version)}>查看差异</button>
          <button className="ts-btn primary small" disabled={busyKey === `activate-${latestVersionData.version}`} onClick={() => onActivate(bizline.id, latestVersionData.version)}>设为生效</button>
          <button className="ts-btn small" disabled={busyKey === 'run'} onClick={() => onRun(bizline.id, latestVersionData.version)}>用此版本运行</button>
          <button className="ts-btn small" onClick={() => onDismiss(bizline.id, latestVersionData.version)}>忽略</button>
        </div>
      ) : null}

      {editing ? (
        <div className="ts-card">
          <h3 className="ts-card-title">编辑步骤（基于最新版本 v{bizline.latestVersion}，保存后生成待启用版本）</h3>
          <StepEditor steps={draftSteps} onChange={onDraftChange} materials={materials} menuItems={menuItems} />
          <div className="ts-space-top">
            <label className="ts-muted">修改说明：</label>
            <input className="ts-input" value={editNote} onChange={e => onNoteChange(e.target.value)} placeholder="例如：调整第二步验收标准" />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" disabled={busyKey === 'save-steps'} onClick={onSaveSteps}>保存为新版本（待启用）</button>
            <button className="ts-btn" onClick={onEditCancel}>取消</button>
          </div>
        </div>
      ) : (
        <div className="ts-card">
          <div className="ts-row">
            <h3 className="ts-card-title" style={{ margin: 0 }}>步骤 · 正在查看 v{viewing?.version}{viewing ? `（${VERSION_STATUS_LABEL[viewing.status] || viewing.status}）` : ''}</h3>
            {!viewingIsActive ? <button className="ts-btn small" onClick={onViewActive}>回到生效版本</button> : null}
            {viewing && viewing.version !== bizline.activeVersion && viewing.status !== 'dismissed' ? (
              <>
                <button className="ts-btn small primary" disabled={busyKey === `activate-${viewing.version}`} onClick={() => onActivate(bizline.id, viewing.version)}>{viewing.status === 'archived' ? '恢复为生效' : '设为生效'}</button>
                <button className="ts-btn small" disabled={busyKey === 'run'} onClick={() => onRun(bizline.id, viewing.version)}>用此版本运行</button>
              </>
            ) : null}
          </div>
          {viewedVersion?.diff ? <div className="ts-space-top"><DiffView diff={viewedVersion.diff} summary={viewedVersion.diffSummary} /></div> : null}
          <StepList steps={displaySteps} materials={materials} />
        </div>
      )}

      <div className="ts-card">
        <h3 className="ts-card-title">版本历史</h3>
        <div className="ts-col">
          {versions.map(v => (
            <div className="ts-row" key={v.version}>
              <Badge tone={statusClass(v.status)}>{VERSION_STATUS_LABEL[v.status] || v.status}</Badge>
              <strong>v{v.version}</strong>
              <Badge>{SOURCE_LABEL[v.source] || v.source}</Badge>
              <span className="ts-small">{v.note}</span>
              <span className="ts-muted ts-small">{fmtTime(v.createdAt)}</span>
              {v.analysis?.summary ? <span className="ts-muted ts-small">· {v.analysis.summary}</span> : null}
              <span style={{ flex: 1 }} />
              <button className="ts-btn small" onClick={() => onViewVersion(bizline.id, v.version)}>查看</button>
              {v.status === 'proposed' ? <button className="ts-btn small primary" disabled={busyKey === `activate-${v.version}`} onClick={() => onActivate(bizline.id, v.version)}>设为生效</button> : null}
              {v.status === 'proposed' ? <button className="ts-btn small" disabled={busyKey === 'run'} onClick={() => onRun(bizline.id, v.version)}>运行一次</button> : null}
              {v.status === 'proposed' ? <button className="ts-btn small" onClick={() => onDismiss(bizline.id, v.version)}>忽略</button> : null}
              {v.status !== 'proposed' && v.status !== 'dismissed' && v.version !== bizline.activeVersion ? <button className="ts-btn small" disabled={busyKey === `activate-${v.version}`} onClick={() => onActivate(bizline.id, v.version)}>恢复为生效</button> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="ts-card">
        <h3 className="ts-card-title">最近运行</h3>
        {runs?.length ? (
          <div className="ts-col">
            {runs.map(r => (
              <div className="ts-row" key={r.id}>
                <Badge tone={statusClass(r.status)}>{STATUS_LABEL[r.status] || r.status}</Badge>
                <span className="ts-small">v{r.version}</span>
                <span className="ts-muted ts-small">{fmtTime(r.startedAt)}</span>
                <span className="ts-small">{r.summary || ''}</span>
                {r.healStatus === 'proposed' ? <Badge tone="info">自愈建议 v{r.healProposalVersion}</Badge> : null}
                <span style={{ flex: 1 }} />
                <button className="ts-btn small" onClick={() => onOpenRun(r.id)}>详情</button>
              </div>
            ))}
          </div>
        ) : <div className="ts-muted">暂无运行记录</div>}
      </div>
    </div>
  )
}

function ProposalsTab({ proposals, busyKey, onActivate, onDismiss, onRun, onOpenBizline }) {
  if (!proposals?.length) return <div className="ts-pane"><div className="ts-empty">暂无待启用版本。聊天修改、自愈建议、Git 影响调整和手工编辑都会生成待启用版本，确认后才会生效。</div></div>
  return (
    <div className="ts-pane">
      {proposals.map(p => (
        <div className="ts-card" key={`${p.bizlineId}-${p.version}`}>
          <div className="ts-row">
            <strong>{p.bizlineName}</strong>
            <Badge tone="warn">待启用 v{p.version}</Badge>
            <Badge>{SOURCE_LABEL[p.source] || p.source}</Badge>
            <span className="ts-muted ts-small">{fmtTime(p.createdAt)}</span>
            <span style={{ flex: 1 }} />
            <button className="ts-btn small" onClick={() => onOpenBizline(p.bizlineId)}>查看业务线</button>
            <button className="ts-btn primary small" disabled={busyKey === `activate-${p.bizlineId}-${p.version}`} onClick={() => onActivate(p.bizlineId, p.version)}>设为生效</button>
            <button className="ts-btn small" disabled={busyKey === 'run'} onClick={() => onRun(p.bizlineId, p.version)}>用此版本运行</button>
            <button className="ts-btn small" onClick={() => onDismiss(p.bizlineId, p.version)}>忽略</button>
          </div>
          <div className="ts-space-top">{p.note}</div>
          {p.analysis?.summary ? <div className="ts-muted ts-space-top">分析结论：{p.analysis.summary}</div> : null}
          {p.analysis?.rationale ? <div className="ts-muted">依据：{p.analysis.rationale}</div> : null}
          <div className="ts-space-top"><DiffView diff={p.diff} summary={p.diffSummary} /></div>
        </div>
      ))}
    </div>
  )
}

function RunsTab({ runs, activeRunId, onOpenRun, onCancel, onRefresh, onShowBizline }) {
  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 8 }}>
        <button className="ts-btn small" onClick={onRefresh}>刷新</button>
        {activeRunId ? <Badge tone="warn">正在运行：{activeRunId}</Badge> : null}
      </div>
      {!runs?.length ? <div className="ts-empty">暂无运行记录</div> : (
        <div className="ts-col">
          {runs.map(r => (
            <div className="ts-card" key={r.id} style={{ marginTop: 0 }}>
              <div className="ts-row">
                <Badge tone={statusClass(r.status)}>{STATUS_LABEL[r.status] || r.status}</Badge>
                <strong>{r.bizlineName}</strong>
                <span className="ts-small">v{r.version}</span>
                <span className="ts-muted ts-small">{fmtTime(r.startedAt)} → {fmtTime(r.finishedAt)}</span>
                <span style={{ flex: 1 }} />
                <button className="ts-btn small" onClick={() => onShowBizline(r.bizlineId)}>业务线</button>
                {r.status === 'running' ? <button className="ts-btn small danger" onClick={() => onCancel(r.id)}>取消</button> : null}
                <button className="ts-btn small" onClick={() => onOpenRun(r.id)}>详情</button>
              </div>
              <div className="ts-small ts-space-top">{r.summary || ''}</div>
              {r.heal?.status ? (
                <div className="ts-row ts-space-top">
                  <Badge tone={statusClass(r.heal.status)}>自愈：{r.heal.status}</Badge>
                  {r.heal.verdict ? <Badge>{r.heal.verdict}</Badge> : null}
                  {r.heal.proposalVersion ? <Badge tone="info">待启用 v{r.heal.proposalVersion}</Badge> : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function TouchstoneApp(props) {
  const { onOpenChat, onInitWorkspace } = props
  const [workspaces, setWorkspaces] = useState([])
  const [wsId, setWsId] = useState(() => { try { return localStorage.getItem(WS_STORAGE_KEY) || '' } catch { return '' } })
  const [overview, setOverview] = useState(null)
  const [runs, setRuns] = useState([])
  const [tab, setTab] = useState('bizlines')
  const [selectedId, setSelectedId] = useState(null)
  const [detail, setDetail] = useState(null)
  const [viewedVersion, setViewedVersion] = useState(null)
  const [editing, setEditing] = useState(false)
  const [draftSteps, setDraftSteps] = useState([])
  const [editNote, setEditNote] = useState('')
  const [newOpen, setNewOpen] = useState(false)
  const [busyKey, setBusyKey] = useState('')
  const [toast, setToast] = useState(null)
  const [runModalId, setRunModalId] = useState(null)
  const [fatal, setFatal] = useState('')
  const [materials, setMaterials] = useState([])
  const [menuItems, setMenuItems] = useState([])
  const [domains, setDomains] = useState([])
  const [metaEditor, setMetaEditor] = useState(null)
  const [rewritePreview, setRewritePreview] = useState(null)
  const [recycleOpen, setRecycleOpen] = useState(false)
  const [recycleItems, setRecycleItems] = useState([])
  const toastTimer = useRef(null)
  const polling = useRef(false)
  const selectedRef = useRef(null)
  selectedRef.current = selectedId

  const notify = useCallback((text, type = 'info') => {
    setToast({ text, type })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 4500)
  }, [])

  const loadWorkspaces = useCallback(async () => {
    try {
      const data = await apiGet('/api/touchstone/workspaces')
      const list = data.workspaces || []
      setWorkspaces(list)
      setFatal('')
      setWsId(prev => {
        if (prev && list.some(w => w.workspaceId === prev)) return prev
        const next = list[0]?.workspaceId || ''
        try { if (next) localStorage.setItem(WS_STORAGE_KEY, next) } catch { /* ignore */ }
        return next
      })
    } catch (e) {
      setFatal(String(e.message || e))
    }
  }, [])

  const loadOverview = useCallback(async (workspaceId) => {
    const id = workspaceId || wsId
    if (!id) return
    try {
      const data = await apiGet('/api/touchstone/overview', { workspaceId: id })
      setOverview(data)
      setFatal('')
    } catch (e) {
      setFatal(String(e.message || e))
    }
  }, [wsId])

  const loadRuns = useCallback(async (workspaceId) => {
    const id = workspaceId || wsId
    if (!id) return
    try {
      const data = await apiGet('/api/touchstone/runs', { workspaceId: id })
      setRuns(data.runs || [])
    } catch { /* ignore poll errors */ }
  }, [wsId])

  const loadDetail = useCallback(async (bizlineId) => {
    const id = bizlineId || selectedRef.current
    if (!wsId || !id) { setDetail(null); return }
    try {
      const data = await apiGet('/api/touchstone/bizline', { workspaceId: wsId, id })
      setDetail(data)
    } catch (e) {
      setDetail(null)
    }
  }, [wsId])

  const loadAux = useCallback(async (workspaceId) => {
    const id = workspaceId || wsId
    if (!id) { setMaterials([]); setMenuItems([]); setDomains([]); return }
    try {
      const [mat, dom, menu] = await Promise.all([
        apiGet('/api/touchstone/config/materials', { workspaceId: id }),
        apiGet('/api/touchstone/config/domains', { workspaceId: id }),
        apiGet('/api/touchstone/config/menus', { workspaceId: id, pageSize: 200 }),
      ])
      setMaterials(mat.items || [])
      setDomains(dom.items || [])
      setMenuItems(menu.items || [])
    } catch { /* ignore */ }
  }, [wsId])

  useEffect(() => { loadWorkspaces() }, [loadWorkspaces])
  useEffect(() => {
    if (!wsId) { setOverview(null); setRuns([]); return }
    loadOverview(wsId)
    loadRuns(wsId)
    loadAux(wsId)
    if (selectedRef.current) loadDetail(selectedRef.current)
  }, [wsId, loadOverview, loadRuns, loadDetail, loadAux])

  useEffect(() => {
    if (!wsId) return undefined
    const timer = setInterval(() => {
      if (polling.current) return
      polling.current = true
      Promise.all([
        loadOverview(wsId),
        tab === 'runs' ? loadRuns(wsId) : Promise.resolve(),
      ]).finally(() => { polling.current = false })
    }, 2500)
    return () => clearInterval(timer)
  }, [wsId, tab, loadOverview, loadRuns])

  useEffect(() => {
    if (tab === 'runs' && wsId) loadRuns(wsId)
  }, [tab, wsId, loadRuns])

  const withBusy = async (key, fn) => {
    setBusyKey(key)
    try { await fn() } catch (e) { notify(String(e.message || e), 'error') } finally { setBusyKey('') }
  }

  const selectWorkspace = (event) => {
    const next = event.target.value
    setWsId(next)
    try { localStorage.setItem(WS_STORAGE_KEY, next) } catch { /* ignore */ }
    setSelectedId(null)
    setDetail(null)
    setViewedVersion(null)
    setEditing(false)
    setOverview(null)
  }

  const selectBizline = (id) => {
    setTab('bizlines')
    setSelectedId(id)
    setViewedVersion(null)
    setEditing(false)
    loadDetail(id)
  }

  const clearSelection = () => {
    setSelectedId(null)
    setDetail(null)
    setViewedVersion(null)
    setEditing(false)
    setRewritePreview(null)
    setMetaEditor(null)
  }

  const switchTab = (next) => {
    setTab(next)
    if (next !== 'bizlines' && selectedRef.current) clearSelection()
  }

  const refreshAll = async () => {
    await loadWorkspaces()
    if (wsId) { await loadOverview(wsId); await loadRuns(wsId); await loadAux(wsId); if (selectedId) await loadDetail(selectedId) }
  }

  const handleConfigChanged = async () => {
    if (!wsId) return
    await loadOverview(wsId)
    await loadAux(wsId)
  }

  const handleSaveMeta = (patch) => withBusy('save-meta', async () => {
    if (!metaEditor) return
    const meta = metaEditor
    await apiPost('/api/touchstone/bizline/meta', { workspaceId: wsId, bizlineId: meta.id, patch })
    setMetaEditor(null)
    notify('业务线元信息已保存')
    await loadOverview(wsId)
    if (selectedRef.current === meta.id) await loadDetail(meta.id)
  })

  const handleToggleEnabled = (bizline) => withBusy(`enable-${bizline.id}`, async () => {
    await apiPost('/api/touchstone/bizline/enable', { workspaceId: wsId, bizlineId: bizline.id, enabled: bizline.enabled === false })
    notify(bizline.enabled === false ? `已启用「${bizline.name}」` : `已停用「${bizline.name}」`)
    await loadOverview(wsId)
    if (selectedRef.current === bizline.id) await loadDetail(bizline.id)
  })

  const handleDeleteBizline = (bizline) => withBusy(`delete-${bizline.id}`, async () => {
    if (!window.confirm(`把「${bizline.name}」移入回收站？之后可从回收站恢复。`)) return
    await apiPost('/api/touchstone/bizline/delete', { workspaceId: wsId, bizlineId: bizline.id })
    notify(`已将「${bizline.name}」移入回收站`)
    setSelectedId(null); setDetail(null); setViewedVersion(null); setEditing(false)
    await loadOverview(wsId)
    if (recycleOpen) await loadRecycle()
  })

  const loadRecycle = async () => {
    try { const data = await apiGet('/api/touchstone/bizlines/recycle', { workspaceId: wsId }); setRecycleItems(data.items || []) } catch (e) { notify(String(e.message || e), 'error') }
  }
  const toggleRecycle = async () => {
    const next = !recycleOpen
    setRecycleOpen(next)
    if (next) await loadRecycle()
  }
  const handleRestoreBizline = (item) => withBusy(`restore-${item.id}`, async () => {
    await apiPost('/api/touchstone/bizline/restore', { workspaceId: wsId, bizlineId: item.id })
    notify(`已恢复「${item.name}」`)
    await loadRecycle(); await loadOverview(wsId)
    selectBizline(item.id)
  })

  const handleStartRewrite = (bizline) => withBusy(`rewrite-${bizline.id}`, async () => {
    const data = await apiPost('/api/touchstone/bizline/rewrite-steps', { workspaceId: wsId, bizlineId: bizline.id })
    setRewritePreview({ bizlineId: bizline.id, baseVersion: data.baseVersion, summary: data.summary, steps: data.steps, diff: data.diff, diffSummary: data.diffSummary })
    setEditing(false)
    notify(`AI 改写完成：${data.diffSummary || '无差异'}，请预览后确认`)
  })
  const handleApplyRewrite = () => withBusy('apply-rewrite', async () => {
    if (!rewritePreview) return
    const data = await apiPost('/api/touchstone/bizline/steps', {
      workspaceId: wsId, bizlineId: rewritePreview.bizlineId, baseVersion: rewritePreview.baseVersion,
      steps: rewritePreview.steps, note: `AI 改写：${rewritePreview.summary || '步骤优化'}`, source: 'ai_rewrite',
    })
    const bizlineId = rewritePreview.bizlineId
    setRewritePreview(null)
    notify(`已生成待启用版本 v${data.version.version}（${data.diffSummary}），尚未生效`)
    await loadOverview(wsId)
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId)
  })

  const handleCreateBizline = (payload) => withBusy('create', async () => {
    const data = await apiPost('/api/touchstone/bizlines', { workspaceId: wsId, ...payload })
    setNewOpen(false)
    notify(`已创建业务线「${data.bizline.name}」（v1 已生效）`)
    await loadOverview(wsId)
    selectBizline(data.bizline.id)
  })

  const handleEditStart = () => {
    if (!detail) return
    const latest = detail.latestVersionData || detail.activeVersionData
    setDraftSteps(clone(latest?.steps || []))
    setEditNote('')
    setEditing(true)
    setViewedVersion(null)
  }

  const handleSaveSteps = () => withBusy('save-steps', async () => {
    if (!detail) return
    const data = await apiPost('/api/touchstone/bizline/steps', {
      workspaceId: wsId,
      bizlineId: detail.bizline.id,
      baseVersion: detail.bizline.latestVersion,
      steps: draftSteps,
      note: editNote,
    })
    setEditing(false)
    notify(`已生成待启用版本 v${data.version.version}（${data.diffSummary}），尚未生效`)
    await loadDetail(detail.bizline.id)
    await loadOverview(wsId)
  })

  const handleActivate = (bizlineId, version) => withBusy(`activate-${bizlineId}-${version}`, async () => {
    await apiPost('/api/touchstone/bizline/activate', { workspaceId: wsId, bizlineId, version })
    notify(`已将 v${version} 设为生效版本`)
    await loadOverview(wsId)
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId)
  })

  const handleDismiss = (bizlineId, version) => withBusy(`dismiss-${bizlineId}-${version}`, async () => {
    await apiPost('/api/touchstone/bizline/dismiss', { workspaceId: wsId, bizlineId, version })
    notify(`已忽略待启用版本 v${version}`)
    await loadOverview(wsId)
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId)
  })

  const handleClearImpact = (bizlineId) => withBusy(`impact-${bizlineId}`, async () => {
    await apiPost('/api/touchstone/bizline/clear-impacted', { workspaceId: wsId, bizlineId })
    notify('已清除代码改动标记')
    await loadOverview(wsId)
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId)
  })

  const handleRun = (bizlineId, version) => withBusy('run', async () => {
    const data = await apiPost('/api/touchstone/run/start', { workspaceId: wsId, bizlineId, version })
    notify(`已发起运行 ${data.run.id}（v${data.run.version}）`)
    setRunModalId(data.run.id)
    await loadOverview(wsId)
    await loadRuns(wsId)
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId)
  })

  const handleCancelRun = async (runId) => {
    try {
      await apiPost('/api/touchstone/run/cancel', { workspaceId: wsId, runId })
      notify('已请求取消运行')
      await loadOverview(wsId)
      await loadRuns(wsId)
    } catch (e) { notify(String(e.message || e), 'error') }
  }

  const handleGitSync = () => withBusy('git', async () => {
    const result = await apiPost('/api/touchstone/git/sync', { workspaceId: wsId })
    if (result.upToDate) notify(result.summary || '没有新的代码提交')
    else {
      const affected = (result.affected || []).map(a => `${a.name}${a.proposalVersion ? `（待启用 v${a.proposalVersion}）` : ''}`).join('、')
      notify(`Git 同步完成：${result.summary || ''}${affected ? ` · 受影响：${affected}` : ' · 没有受影响的业务线'}`)
    }
    await loadOverview(wsId)
    await loadRuns(wsId)
    if (selectedRef.current) await loadDetail(selectedRef.current)
  })

  const handleOpenChat = (bizline) => {
    if (!wsId) { notify('请先创建或选择工作区', 'error'); return }
    const prompt = `请读取试金石业务线「${bizline.name}」（ID：${bizline.id}）的当前最新版本步骤，然后按我的要求修改：`
    if (onOpenChat) onOpenChat(prompt, wsId)
    else notify('官方聊天入口不可用', 'error')
  }

  const viewVersion = (bizlineId, version) => withBusy(`view-${version}`, async () => {
    const data = await apiGet('/api/touchstone/version', { workspaceId: wsId, bizlineId, version })
    setViewedVersion({ version: data.version, diff: data.diff, diffSummary: data.diffSummary })
    setEditing(false)
  })

  const grouped = useMemo(() => {
    const map = new Map()
    for (const bizline of overview?.bizlines || []) {
      const domain = bizline.domain || '未分组'
      if (!map.has(domain)) map.set(domain, [])
      map.get(domain).push(bizline)
    }
    const order = new Map(domains.map((d, i) => [d.name, Number(d.sortOrder ?? i)]))
    return [...map.entries()].sort((a, b) => (order.get(a[0]) ?? 9999) - (order.get(b[0]) ?? 9999))
  }, [overview, domains])

  const selectedWorkspace = workspaces.find(w => w.workspaceId === wsId)
  const git = overview?.git
  const activeRun = overview?.activeRun

  return (
    <div className="ts-app">
      <div className="ts-header">
        <BrandLogo size={34} />
        <span className="ts-slogan">千锤百测 · 真金自现</span>
        {workspaces.length > 0 ? (
          <select className="ts-select" value={wsId} onChange={selectWorkspace} title="当前测试项目（dsh 工作区）">
            {workspaces.map(w => <option key={w.workspaceId} value={w.workspaceId}>{w.title}（{w.path}）</option>)}
          </select>
        ) : (
          <button className="ts-btn small" onClick={async () => {
            try {
              if (onInitWorkspace) await onInitWorkspace()
              await loadWorkspaces()
            } catch (e) { notify(String(e.message || e), 'error') }
          }}>初始化默认工作区</button>
        )}
        <span className="ts-header-space" />
        {overview && !overview.modelAvailable ? <Badge tone="warn">未配置默认模型：会话通道步骤需先设置模型</Badge> : null}
        {git?.isGit ? (
          <>
            <Badge tone={git.pending ? 'warn' : 'ok'}>
              Git {git.branch || ''} {git.pending ? `· ${git.commitCount} 个新提交待分析` : '· 已同步'}
            </Badge>
            <button className="ts-btn small" disabled={busyKey === 'git' || git.syncing || !git.pending} onClick={handleGitSync}>
              {busyKey === 'git' || git.syncing ? '分析中…' : '同步代码变更'}
            </button>
          </>
        ) : <Badge>非 Git 仓库</Badge>}
        <button className="ts-btn small" onClick={refreshAll}>刷新</button>
      </div>

      {toast ? (
        <div className={`ts-toast ${toast.type === 'error' ? 'error' : ''}`}>
          <span>{toast.text}</span>
          <button className="ts-btn small" onClick={() => setToast(null)}>×</button>
        </div>
      ) : null}
      {fatal ? <div className="ts-banner" style={{ margin: '12px 24px 0' }}><span className="ts-err">{fatal}</span><button className="ts-btn small" onClick={refreshAll}>重试</button></div> : null}
      {overview?.runReady && !overview.runReady.ok ? (
        <div className="ts-banner" style={{ margin: '12px 24px 0' }}>
          <Badge tone="warn">运行未就绪</Badge>
          <span>{overview.runReady.issues.join('；')}</span>
          <button className="ts-btn small" onClick={() => setTab('config')}>去配置</button>
        </div>
      ) : null}
      {overview?.runReady?.warnings?.length ? (
        <div className="ts-muted ts-small" style={{ margin: '6px 24px 0' }}>配置提示：{overview.runReady.warnings.join('；')}</div>
      ) : null}

      {!wsId ? (
        <div className="ts-pane"><div className="ts-empty">还没有可用的 dsh 工作区。请先在 dsh 中新建或选择工作区，再回到这里。</div></div>
      ) : (
        <>
          <div className="ts-tabs">
            <button className={`ts-tab ${tab === 'bizlines' ? 'active' : ''}`} onClick={() => switchTab('bizlines')}>业务线（{overview?.bizlines?.length ?? 0}）</button>
            <button className={`ts-tab ${tab === 'proposals' ? 'active' : ''}`} onClick={() => switchTab('proposals')}>待启用版本（{overview?.proposals?.length ?? 0}）</button>
            <button className={`ts-tab ${tab === 'runs' ? 'active' : ''}`} onClick={() => switchTab('runs')}>运行记录</button>
            <button className={`ts-tab ${tab === 'config' ? 'active' : ''}`} onClick={() => switchTab('config')}>项目配置</button>
            <span style={{ flex: 1 }} />
            {selectedWorkspace ? <span className="ts-muted ts-small" style={{ alignSelf: 'center' }}>{selectedWorkspace.path}</span> : null}
          </div>
          {activeRun ? (
            <div className="ts-banner" style={{ margin: '10px 24px 0' }}>
              <Badge tone="warn">运行中</Badge>
              <span>{activeRun.bizlineName} v{activeRun.version} · 步骤 {Math.min(activeRun.currentStepIndex + 1, activeRun.steps.length)}/{activeRun.steps.length}</span>
              <button className="ts-btn small" onClick={() => setRunModalId(activeRun.id)}>查看</button>
              <button className="ts-btn small danger" onClick={() => handleCancelRun(activeRun.id)}>取消运行</button>
            </div>
          ) : null}
          <div className="ts-body">
            {tab === 'config' ? <ConfigPanel wsId={wsId} notify={notify} onChanged={handleConfigChanged} /> : null}
            {tab === 'bizlines' ? (
              <div className="ts-split">
                <div className="ts-sidebar ts-sidebar-full">
                  <div className="ts-row" style={{ marginBottom: 8 }}>
                    <button className="ts-btn primary small" onClick={() => setNewOpen(v => !v)}>{newOpen ? '收起' : '+ 新建业务线'}</button>
                    <span className="ts-muted ts-small">{overview?.bizlines?.length ?? 0} 条业务线</span>
                    <span style={{ flex: 1 }} />
                    <button className="ts-btn small" onClick={toggleRecycle}>回收站{recycleItems.length ? `（${recycleItems.length}）` : ''}</button>
                  </div>
                  {newOpen ? <NewBizlineForm busy={busyKey === 'create'} onSubmit={handleCreateBizline} onCancel={() => setNewOpen(false)} /> : null}
                  {recycleOpen ? (
                    <div className="ts-card" style={{ marginTop: 0 }}>
                      {recycleItems.length ? recycleItems.map(item => (
                        <div className="ts-row ts-small" key={item.id} style={{ marginBottom: 4 }}>
                          <span>{item.code} {item.name}</span>
                          <span style={{ flex: 1 }} />
                          <button className="ts-btn small" disabled={busyKey === `restore-${item.id}`} onClick={() => handleRestoreBizline(item)}>恢复</button>
                        </div>
                      )) : <div className="ts-muted ts-small">回收站为空</div>}
                    </div>
                  ) : null}
                  {grouped.length === 0 && !newOpen ? <div className="ts-empty">还没有业务线。点击“新建业务线”或在官方聊天里让 AI 创建一条。</div> : null}
                  {grouped.map(([domain, list]) => (
                    <div key={domain}>
                      <div className="ts-domain-title">{domain}</div>
                      <div className="ts-line-grid">
                        {list.map(b => {
                          const activeForLine = activeRun && activeRun.bizlineId === b.id ? activeRun : null
                          const cardStatus = activeForLine ? activeForLine.status : (b.lastRun?.status || 'pending')
                          const totalSteps = Number(b.stepCount) || 0
                          const activeDone = activeForLine
                            ? activeForLine.steps.filter(s => s.status === 'passed' || s.status === 'failed' || s.status === 'skipped').length
                            : Number(b.doneSteps) || 0
                          const doneSteps = Math.min(Math.max(activeDone, 0), totalSteps)
                          return (
                          <div key={b.id} className={`ts-line-item is-${cardBorderTone(cardStatus)} ${selectedId === b.id ? 'selected' : ''}`} title={b.description || b.name} onClick={() => selectBizline(b.id)}>
                            <span className="ts-lc-top">
                              <span className="ts-lc-code">{b.code}</span>
                              <span className="ts-lc-badges">
                                {b.enabled === false ? <span className="ts-lc-off-tag">未启用</span> : null}
                                {b.impacted ? <span className="ts-lc-retest">需重测</span> : null}
                                <StatusPill status={cardStatus} />
                              </span>
                            </span>
                            <span className="ts-lc-name">{b.name}</span>
                            {totalSteps > 0 ? (
                              <span className="ts-lc-prog" title={`已执行 ${doneSteps} 步，共 ${totalSteps} 步`}>
                                <span className="ts-lc-prog-track">
                                  <span className="ts-lc-prog-fill" style={{ width: `${Math.round((doneSteps / totalSteps) * 100)}%` }} />
                                </span>
                                <span className="ts-lc-prog-text">{doneSteps} / {totalSteps} 步</span>
                              </span>
                            ) : null}
                            {Number(b.testCount) > 0 ? (
                              <span className="ts-lc-meta">测试 {b.testCount} 次 · 成功率 {fmtRate(b.successRate)}%</span>
                            ) : null}
                          </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            {tab === 'proposals' ? (
              <ProposalsTab
                proposals={overview?.proposals || []}
                busyKey={busyKey}
                onActivate={handleActivate}
                onDismiss={handleDismiss}
                onRun={handleRun}
                onOpenBizline={selectBizline}
              />
            ) : null}
            {tab === 'runs' ? (
              <RunsTab
                runs={runs}
                activeRunId={overview?.activeRun?.id || null}
                onOpenRun={(id) => setRunModalId(id)}
                onCancel={handleCancelRun}
                onRefresh={() => loadRuns(wsId)}
                onShowBizline={selectBizline}
              />
            ) : null}
          </div>
        </>
      )}
      {tab === 'bizlines' && selectedId ? (
        <DetailDrawer
          title={metaEditor && detail?.bizline?.id === metaEditor.id ? '编辑元信息' : '业务线详情'}
          onClose={clearSelection}
        >
          {metaEditor && detail?.bizline?.id === metaEditor.id ? (
            <MetaEditor meta={metaEditor} domains={domains} busyKey={busyKey} onSave={handleSaveMeta} onCancel={() => setMetaEditor(null)} />
          ) : (
            <BizlineDetail
              detail={detail}
              viewedVersion={viewedVersion}
              editing={editing}
              draftSteps={draftSteps}
              editNote={editNote}
              busyKey={busyKey}
              materials={materials}
              menuItems={menuItems}
              rewritePreview={rewritePreview}
              onRefresh={() => loadDetail(selectedId)}
              onEditStart={handleEditStart}
              onEditCancel={() => setEditing(false)}
              onDraftChange={setDraftSteps}
              onNoteChange={setEditNote}
              onSaveSteps={handleSaveSteps}
              onActivate={handleActivate}
              onDismiss={handleDismiss}
              onRun={handleRun}
              onViewVersion={viewVersion}
              onViewActive={() => setViewedVersion(null)}
              onOpenRun={(id) => setRunModalId(id)}
              onOpenChat={handleOpenChat}
              onClearImpact={handleClearImpact}
              onToggleEnabled={handleToggleEnabled}
              onDeleteBizline={handleDeleteBizline}
              onEditMeta={(bizline) => setMetaEditor(bizline)}
              onStartRewrite={handleStartRewrite}
              onApplyRewrite={handleApplyRewrite}
              onCancelRewrite={() => setRewritePreview(null)}
            />
          )}
        </DetailDrawer>
      ) : null}
      {runModalId ? (
        <RunDetailModal
          workspaceId={wsId}
          runId={runModalId}
          onClose={() => setRunModalId(null)}
          onCancel={handleCancelRun}
          onActivate={handleActivate}
        />
      ) : null}
    </div>
  )
}

function BrandMark({ size = 34, className = '' }) {
  const gradId = useMemo(() => `ts-gold-grad-${Math.random().toString(36).slice(2, 8)}`, [])
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2D57E" />
          <stop offset="1" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      <polygon className="ts-brand-stone" points="48,10 82,29 82,67 48,86 14,67 14,29" />
      <polygon points="48,10 82,29 82,67 48,86 14,67 14,29" fill="none" stroke={`url(#${gradId})`} strokeWidth="5" strokeLinejoin="round" />
      <path d="M48 48 L48 31 M48 48 L64 58 M48 48 L32 58" fill="none" stroke={`url(#${gradId})`} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="48" cy="28" r="5" fill="#F2D57E" />
      <circle cx="66" cy="59" r="5" fill="#C9A227" />
      <circle cx="30" cy="59" r="5" fill="#C9A227" />
      <circle cx="48" cy="48" r="4" fill="#F2D57E" />
    </svg>
  )
}

function BrandLogo({ size = 34 }) {
  const cnSize = Math.max(14, Math.round(size * 0.47))
  const enSize = Math.min(10, Math.max(8, Math.round(size * 0.2)))
  return (
    <div className="ts-brand" style={{ gap: `${Math.round(size * 0.28)}px` }}>
      <BrandMark size={size} className="ts-brand-mark" />
      <div className="ts-brand-text">
        <span className="ts-brand-cn" style={{ fontSize: `${cnSize}px` }}>试金石</span>
        <span className="ts-brand-en" style={{ fontSize: `${enSize}px` }}>TOUCHSTONE</span>
      </div>
    </div>
  )
}

function TouchstoneIcon({ size = 16 }) {
  return <BrandMark size={size} />
}

export const name = 'dsh-touchstone-client'
export const inject = ['slots', 'uiWorkspace', 'workspaces']

export function apply(ctx) {
  if (!ctx.slots?.inject) return
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 50,
    label: '试金石',
  }, TouchstoneIcon))

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    inject: () => ({
      onOpenChat: (prompt, workspaceId) => ctx.uiWorkspace.startSession(workspaceId, {
        prompt,
        whenDraftExists: 'append',
      }),
      onInitWorkspace: async () => {
        const workspaces = ctx.get?.('workspaces') ?? ctx.workspaces
        if (workspaces?.initializeDefault) await workspaces.initializeDefault()
      },
    }),
  }, TouchstoneApp))

  for (const toolName of Object.keys(TOOL_TITLES)) {
    ctx.slots.inject('tool.call.toolview', () => ctx.slots.register({
      name: 'tool.call.toolview',
      key: toolName,
    }, ToolCard))
  }
}
