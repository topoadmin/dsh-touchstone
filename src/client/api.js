export async function apiGet(path, params = {}) {
  const url = new URL(path, window.location.origin)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value))
  }
  const res = await fetch(url.pathname + url.search, { credentials: 'same-origin' })
  const data = await res.json().catch(() => ({ ok: false, error: { message: `HTTP ${res.status}` } }))
  if (!res.ok || data.ok === false) throw new Error(data?.error?.message || `请求失败（HTTP ${res.status}）`)
  return data
}

export async function apiPost(path, payload = {}) {
  const res = await fetch(path, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({ ok: false, error: { message: `HTTP ${res.status}` } }))
  if (!res.ok || data.ok === false) throw new Error(data?.error?.message || `请求失败（HTTP ${res.status}）`)
  return data
}
