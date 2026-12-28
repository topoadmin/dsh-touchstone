import { createHash } from 'node:crypto'
import { unlink } from 'node:fs/promises'
import { join } from 'node:path'
import { dataDir, readJson, writeJsonAtomic, withLock } from './store.js'

export function scriptsDir(ws) { return join(dataDir(ws), 'scripts') }

export function scriptCacheFile(ws, bizlineId, version, stepId) {
  return join(scriptsDir(ws), String(bizlineId), `v${Number(version)}`, `${String(stepId)}.json`)
}

export function stepFingerprint(step) {
  const relevant = {
    title: step?.title || '',
    goal: step?.goal || '',
    description: step?.description || '',
    expected: step?.expected || '',
    menu_name: step?.menu_name || '',
    entry_name: step?.entry_name || '',
    button_name: step?.button_name || '',
    page_path: step?.page_path || '',
    material_ids: Array.isArray(step?.material_ids) ? step.material_ids : [],
    stage: step?.stage || 'test',
  }
  return createHash('sha256').update(JSON.stringify(relevant)).digest('hex').slice(0, 16)
}

export async function readScriptCache(ws, ref) {
  const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId)
  const entry = await readJson(file, null).catch(() => null)
  if (!entry || !Array.isArray(entry.actions) || entry.actions.length === 0) return null
  if (ref.fingerprint && entry.fingerprint && entry.fingerprint !== ref.fingerprint) return null
  return { ...entry, file }
}

export async function writeScriptCache(ws, ref, payload) {
  return withLock(`${ws}:scripts`, async () => {
    const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId)
    const existing = await readJson(file, null).catch(() => null)
    const now = new Date().toISOString()
    const entry = {
      version: 1,
      bizlineId: ref.bizlineId,
      bizlineVersion: Number(ref.version),
      stepId: ref.stepId,
      stepTitle: payload.stepTitle || existing?.stepTitle || '',
      fingerprint: ref.fingerprint,
      summary: String(payload.summary || existing?.summary || '').trim(),
      actions: payload.actions,
      options: payload.options && typeof payload.options === 'object' ? payload.options : {},
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      hitCount: existing?.hitCount || 0,
      passCount: existing?.passCount || 0,
      failCount: existing?.failCount || 0,
      consecutiveFails: 0,
      lastRunId: payload.runId || existing?.lastRunId || null,
    }
    await writeJsonAtomic(file, entry)
    return entry
  })
}

export async function recordScriptCacheResult(ws, ref, { passed, runId = null, hit = true } = {}) {
  return withLock(`${ws}:scripts`, async () => {
    const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId)
    const entry = await readJson(file, null).catch(() => null)
    if (!entry) return null
    if (hit) entry.hitCount = Number(entry.hitCount || 0) + 1
    if (passed) {
      entry.passCount = Number(entry.passCount || 0) + 1
      entry.consecutiveFails = 0
    } else {
      entry.failCount = Number(entry.failCount || 0) + 1
      entry.consecutiveFails = Number(entry.consecutiveFails || 0) + 1
    }
    if (runId) entry.lastRunId = runId
    entry.lastResult = passed ? 'passed' : 'failed'
    entry.lastRunAt = new Date().toISOString()
    entry.updatedAt = entry.lastRunAt
    await writeJsonAtomic(file, entry)
    return entry
  })
}

export async function deleteScriptCache(ws, ref) {
  const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId)
  try { await unlink(file) } catch { /* ignore */ }
}

const captureContexts = new Map()
const pendingScripts = new Map()

export function setActionCaptureContext(sessionId, context) {
  if (!sessionId) return
  captureContexts.set(sessionId, context)
  pendingScripts.delete(sessionId)
}

export function capturePendingActionScript(sessionId, script) {
  if (!sessionId || !captureContexts.has(sessionId)) return false
  pendingScripts.set(sessionId, script)
  return true
}

export function takePendingActionScript(sessionId) {
  const script = pendingScripts.get(sessionId) || null
  pendingScripts.delete(sessionId)
  captureContexts.delete(sessionId)
  return script
}

export function clearActionCapture(sessionId) {
  if (!sessionId) return
  pendingScripts.delete(sessionId)
  captureContexts.delete(sessionId)
}
