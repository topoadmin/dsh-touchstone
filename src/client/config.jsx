import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiGet, apiPost } from './api.js'

function Badge({ children, tone }) {
  return <span className={`ts-chip ${tone || ''}`}>{children}</span>
}

function fmtTime(iso) {
  if (!iso) return '-'
  try { return new Date(iso).toLocaleString() } catch { return iso }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const text = String(reader.result || '')
      const idx = text.indexOf(',')
      resolve(idx >= 0 ? text.slice(idx + 1) : text)
    }
    reader.onerror = () => reject(new Error('读取文件失败'))
    reader.readAsDataURL(file)
  })
}

// ---------------- 被测地址 ----------------
function EnvironmentsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(null)
  const load = useCallback(async () => {
    try { const data = await apiGet('/api/touchstone/config/environments', { workspaceId: wsId }); setItems(data.items || []) } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, notify])
  useEffect(() => { load() }, [load])

  const save = async () => {
    if (!form) return
    try {
      if (form.id) await apiPost('/api/touchstone/config/environments/update', { workspaceId: wsId, id: form.id, ...form })
      else await apiPost('/api/touchstone/config/environments', { workspaceId: wsId, ...form })
      setForm(null)
      await load()
      notify('被测地址已保存')
      onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const toggle = async (item) => {
    try {
      await apiPost('/api/touchstone/config/environments/update', { workspaceId: wsId, id: item.id, isActive: !item.isActive })
      await load(); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const remove = async (item) => {
    if (!window.confirm(`删除被测地址「${item.name || item.baseUrl}」？`)) return
    try {
      await apiPost('/api/touchstone/config/environments/delete', { workspaceId: wsId, id: item.id })
      await load(); notify('已删除被测地址'); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }

  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        <button className="ts-btn primary small" onClick={() => setForm({ name: '', kind: 'pc', baseUrl: '', description: '', isActive: true })}>+ 新增被测地址</button>
        <button className="ts-btn small" onClick={load}>刷新</button>
        <span className="ts-muted ts-small">运行会话步骤优先使用启用的 PC 站点；未配置启用站点时禁止发起运行。</span>
      </div>
      {form ? (
        <div className="ts-card">
          <h3 className="ts-card-title">{form.id ? '编辑被测地址' : '新增被测地址'}</h3>
          <div className="ts-form-grid">
            <label>名称</label>
            <input className="ts-input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="例如 测试环境（PC）" />
            <label>类型</label>
            <select className="ts-select" value={form.kind || 'pc'} onChange={e => setForm({ ...form, kind: e.target.value })}>
              <option value="pc">PC</option>
              <option value="h5">H5 移动端</option>
            </select>
            <label>站点地址 *</label>
            <input className="ts-input ts-mono" value={form.baseUrl || ''} onChange={e => setForm({ ...form, baseUrl: e.target.value })} placeholder="https://example.com/" />
            <label>说明</label>
            <textarea className="ts-textarea" value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="登录方式、接口前缀、写库许可证等环境约定" />
            <label>启用</label>
            <input type="checkbox" checked={form.isActive !== false} onChange={e => setForm({ ...form, isActive: e.target.checked })} />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" onClick={save}>保存</button>
            <button className="ts-btn" onClick={() => setForm(null)}>取消</button>
          </div>
        </div>
      ) : null}
      {items.map(item => (
        <div className="ts-card" key={item.id}>
          <div className="ts-row">
            <strong>{item.name || item.baseUrl}</strong>
            <Badge tone={item.kind === 'pc' ? 'info' : ''}>{item.kind.toUpperCase()}</Badge>
            {item.isActive ? <Badge tone="ok">启用</Badge> : <Badge>停用</Badge>}
            <a className="ts-small" href={item.baseUrl} target="_blank" rel="noreferrer">{item.baseUrl}</a>
            <span style={{ flex: 1 }} />
            <button className="ts-btn small" onClick={() => setForm({ ...item })}>编辑</button>
            <button className="ts-btn small" onClick={() => toggle(item)}>{item.isActive ? '停用' : '启用'}</button>
            <button className="ts-btn small danger" onClick={() => remove(item)}>删除</button>
          </div>
          {item.description ? <div className="ts-muted ts-small ts-space-top">{item.description}</div> : null}
        </div>
      ))}
      {!items.length && !form ? <div className="ts-empty">还没有被测地址，点击“新增被测地址”添加。</div> : null}
    </div>
  )
}

// ---------------- 测试账号本 ----------------
function AccountsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(null)
  const load = useCallback(async () => {
    try { const data = await apiGet('/api/touchstone/config/accounts', { workspaceId: wsId }); setItems(data.items || []) } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, notify])
  useEffect(() => { load() }, [load])

  const save = async () => {
    if (!form) return
    const payload = {
      workspaceId: wsId, id: form.id, roleLabel: form.roleLabel, username: form.username,
      note: form.note, isActive: form.isActive !== false,
    }
    if (form.password) payload.password = form.password
    if (form.clearPassword) payload.clearPassword = true
    try {
      if (form.id) await apiPost('/api/touchstone/config/accounts/update', payload)
      else await apiPost('/api/touchstone/config/accounts', payload)
      setForm(null); await load(); notify('测试账号已保存'); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const toggle = async (item) => {
    try { await apiPost('/api/touchstone/config/accounts/update', { workspaceId: wsId, id: item.id, isActive: !item.isActive }); await load(); onChanged?.() } catch (e) { notify(String(e.message || e), 'error') }
  }
  const remove = async (item) => {
    if (!window.confirm(`删除测试账号「${item.roleLabel || item.username}」？`)) return
    try { await apiPost('/api/touchstone/config/accounts/delete', { workspaceId: wsId, id: item.id }); await load(); notify('已删除账号'); onChanged?.() } catch (e) { notify(String(e.message || e), 'error') }
  }

  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        <button className="ts-btn primary small" onClick={() => setForm({ roleLabel: '', username: '', password: '', note: '', isActive: true })}>+ 新增账号</button>
        <button className="ts-btn small" onClick={load}>刷新</button>
        <span className="ts-muted ts-small">密码只保存在工作区本地 secrets.local.json（不入 Git），接口不返回密码明文。</span>
      </div>
      {form ? (
        <div className="ts-card">
          <h3 className="ts-card-title">{form.id ? '编辑测试账号' : '新增测试账号'}</h3>
          <div className="ts-form-grid">
            <label>角色</label>
            <input className="ts-input" value={form.roleLabel || ''} onChange={e => setForm({ ...form, roleLabel: e.target.value })} placeholder="例如 管理员 / 档案业务员" />
            <label>用户名 *</label>
            <input className="ts-input" value={form.username || ''} onChange={e => setForm({ ...form, username: e.target.value })} />
            <label>{form.id ? '密码（留空保持不变）' : '密码'}</label>
            <div className="ts-row">
              <input className="ts-input" type="password" value={form.password || ''} onChange={e => setForm({ ...form, password: e.target.value, clearPassword: false })} placeholder={form.id && form.hasPassword ? '留空保持不变' : '输入密码'} style={{ flex: 1 }} />
              {form.id && form.hasPassword ? <label className="ts-small ts-muted" style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={Boolean(form.clearPassword)} onChange={e => setForm({ ...form, clearPassword: e.target.checked, password: '' })} /> 清空密码</label> : null}
            </div>
            <label>备注</label>
            <textarea className="ts-textarea" value={form.note || ''} onChange={e => setForm({ ...form, note: e.target.value })} />
            <label>启用</label>
            <input type="checkbox" checked={form.isActive !== false} onChange={e => setForm({ ...form, isActive: e.target.checked })} />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" onClick={save}>保存</button>
            <button className="ts-btn" onClick={() => setForm(null)}>取消</button>
          </div>
        </div>
      ) : null}
      {items.map(item => (
        <div className="ts-card" key={item.id}>
          <div className="ts-row">
            <strong>{item.roleLabel || '未标注角色'}</strong>
            <span className="ts-mono">{item.username}</span>
            {item.hasPassword ? <Badge tone="ok">已设密码</Badge> : <Badge tone="warn">未设密码</Badge>}
            {item.isActive ? <Badge tone="ok">启用</Badge> : <Badge>停用</Badge>}
            <span style={{ flex: 1 }} />
            <button className="ts-btn small" onClick={() => setForm({ ...item, password: '', clearPassword: false })}>编辑</button>
            <button className="ts-btn small" onClick={() => toggle(item)}>{item.isActive ? '停用' : '启用'}</button>
            <button className="ts-btn small danger" onClick={() => remove(item)}>删除</button>
          </div>
          {item.note ? <div className="ts-muted ts-small ts-space-top">{item.note}</div> : null}
        </div>
      ))}
      {!items.length && !form ? <div className="ts-empty">还没有测试账号。</div> : null}
    </div>
  )
}

// ---------------- 测试素材库 ----------------
function MaterialsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = useState([])
  const [keyword, setKeyword] = useState('')
  const [form, setForm] = useState(null)
  const fileRef = useRef(null)
  const load = useCallback(async (kw = keyword) => {
    try { const data = await apiGet('/api/touchstone/config/materials', { workspaceId: wsId, keyword: kw }); setItems(data.items || []) } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, keyword, notify])
  useEffect(() => { load('') }, [wsId]) // eslint-disable-line

  const startUpload = () => {
    setForm({ name: '', usageDesc: '', uploadFileName: '', file: null })
  }
  const save = async () => {
    if (!form?.file) { notify('请选择要上传的文件', 'error'); return }
    try {
      const contentBase64 = await fileToBase64(form.file)
      await apiPost('/api/touchstone/config/materials', {
        workspaceId: wsId, name: form.name, usageDesc: form.usageDesc, uploadFileName: form.uploadFileName,
        fileName: form.file.name, mime: form.file.type || 'application/octet-stream', contentBase64,
      })
      setForm(null); if (fileRef.current) fileRef.current.value = ''
      await load(keyword); notify('素材已上传'); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const remove = async (item, force = false) => {
    try {
      const res = await apiPost('/api/touchstone/config/materials/delete', { workspaceId: wsId, id: item.id, force })
      await load(keyword); notify('已删除素材'); onChanged?.()
      return res
    } catch (e) {
      const msg = String(e.message || e)
      if (!force && msg.includes('引用')) {
        if (window.confirm(`${msg}\n\n仍然强制删除该素材？（步骤里的绑定不会被自动移除）`)) await remove(item, true)
      } else notify(msg, 'error')
    }
  }

  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        <button className="ts-btn primary small" onClick={startUpload}>+ 上传素材</button>
        <input className="ts-input" style={{ width: 220 }} placeholder="搜索名称/用途/文件名" value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') load(keyword) }} />
        <button className="ts-btn small" onClick={() => load(keyword)}>搜索</button>
        <span className="ts-muted ts-small">素材文件只保存在本机 .dsh-touchstone/materials/（不入 Git）；元数据随 Git。</span>
      </div>
      {form ? (
        <div className="ts-card">
          <h3 className="ts-card-title">上传测试素材</h3>
          <div className="ts-form-grid">
            <label>文件 *</label>
            <input ref={fileRef} type="file" onChange={e => setForm({ ...form, file: e.target.files?.[0] || null })} />
            <label>素材名称</label>
            <input className="ts-input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="默认使用文件名" />
            <label>用途说明</label>
            <textarea className="ts-textarea" value={form.usageDesc || ''} onChange={e => setForm({ ...form, usageDesc: e.target.value })} />
            <label>上传时文件名</label>
            <input className="ts-input" value={form.uploadFileName || ''} onChange={e => setForm({ ...form, uploadFileName: e.target.value })} placeholder="可选：页面要求的上传文件名" />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" onClick={save}>上传</button>
            <button className="ts-btn" onClick={() => setForm(null)}>取消</button>
          </div>
        </div>
      ) : null}
      {items.map(item => (
        <div className="ts-card" key={item.id}>
          <div className="ts-row">
            <strong>{item.name}</strong>
            <Badge>{item.fileName}</Badge>
            <span className="ts-muted ts-small">{(Number(item.size || 0) / 1024).toFixed(1)} KB · {fmtTime(item.createdAt)}</span>
            <span style={{ flex: 1 }} />
            <button className="ts-btn small" onClick={() => { const url = `/api/touchstone/config/materials/file?workspaceId=${encodeURIComponent(wsId)}&id=${encodeURIComponent(item.id)}`; window.open(url, '_blank') }}>预览/下载</button>
            <button className="ts-btn small danger" onClick={() => remove(item)}>删除</button>
          </div>
          {item.usageDesc ? <div className="ts-muted ts-small ts-space-top">{item.usageDesc}</div> : null}
        </div>
      ))}
      {!items.length && !form ? <div className="ts-empty">素材库为空。</div> : null}
    </div>
  )
}

// ---------------- 业务域 ----------------
function DomainsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(null)
  const load = useCallback(async () => {
    try { const data = await apiGet('/api/touchstone/config/domains', { workspaceId: wsId }); setItems(data.items || []) } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, notify])
  useEffect(() => { load() }, [load])
  const save = async () => {
    if (!form) return
    try {
      if (form.id) await apiPost('/api/touchstone/config/domains/update', { workspaceId: wsId, id: form.id, ...form })
      else await apiPost('/api/touchstone/config/domains', { workspaceId: wsId, ...form })
      setForm(null); await load(); notify('业务域已保存'); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const move = async (item, delta) => {
    try { await apiPost('/api/touchstone/config/domains/update', { workspaceId: wsId, id: item.id, sortOrder: Number(item.sortOrder || 0) + delta }); await load() } catch (e) { notify(String(e.message || e), 'error') }
  }
  const remove = async (item) => {
    if (!window.confirm(`删除业务域「${item.name}」？（不会删除业务线）`)) return
    try { await apiPost('/api/touchstone/config/domains/delete', { workspaceId: wsId, id: item.id }); await load(); notify('已删除业务域') } catch (e) { notify(String(e.message || e), 'error') }
  }
  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        <button className="ts-btn primary small" onClick={() => setForm({ code: '', name: '', description: '' })}>+ 新增业务域</button>
        <button className="ts-btn small" onClick={load}>刷新</button>
        <span className="ts-muted ts-small">业务域用于业务线看板分组排序；业务线名称字符串仍作为展示字段保留。</span>
      </div>
      {form ? (
        <div className="ts-card">
          <h3 className="ts-card-title">{form.id ? '编辑业务域' : '新增业务域'}</h3>
          <div className="ts-form-grid">
            <label>编号</label><input className="ts-input" value={form.code || ''} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="例如 A" />
            <label>名称 *</label><input className="ts-input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
            <label>说明</label><textarea className="ts-textarea" value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" onClick={save}>保存</button>
            <button className="ts-btn" onClick={() => setForm(null)}>取消</button>
          </div>
        </div>
      ) : null}
      {items.map(item => (
        <div className="ts-card" key={item.id}>
          <div className="ts-row">
            <Badge>{item.code}</Badge>
            <strong>{item.name}</strong>
            <span className="ts-muted ts-small">排序 {item.sortOrder}</span>
            <span style={{ flex: 1 }} />
            <button className="ts-btn small" onClick={() => move(item, -1)}>上移</button>
            <button className="ts-btn small" onClick={() => move(item, 1)}>下移</button>
            <button className="ts-btn small" onClick={() => setForm({ ...item })}>编辑</button>
            <button className="ts-btn small danger" onClick={() => remove(item)}>删除</button>
          </div>
          {item.description ? <div className="ts-muted ts-small ts-space-top">{item.description}</div> : null}
        </div>
      ))}
      {!items.length && !form ? <div className="ts-empty">还没有业务域。</div> : null}
    </div>
  )
}

// ---------------- 项目规则库 ----------------
function RulesTab({ wsId, notify, onChanged }) {
  const [items, setItems] = useState([])
  const [revisions, setRevisions] = useState([])
  const [form, setForm] = useState(null)
  const [showRevisions, setShowRevisions] = useState(null)
  const load = useCallback(async () => {
    try { const data = await apiGet('/api/touchstone/config/rules', { workspaceId: wsId }); setItems(data.items || []); setRevisions(data.revisions || []) } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, notify])
  useEffect(() => { load() }, [load])
  const save = async () => {
    if (!form) return
    const payload = {
      workspaceId: wsId, id: form.id, title: form.title, content: form.content,
      trigger: form.trigger, keywords: form.keywordsText ? form.keywordsText.split(/[\n,，]/).map(x => x.trim()).filter(Boolean) : [],
      enabled: form.enabled !== false,
    }
    try {
      if (form.id) await apiPost('/api/touchstone/config/rules/update', payload)
      else await apiPost('/api/touchstone/config/rules', payload)
      setForm(null); await load(); notify('规则已保存'); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error') }
  }
  const toggle = async (item) => {
    try { await apiPost('/api/touchstone/config/rules/update', { workspaceId: wsId, id: item.id, enabled: !item.enabled }); await load(); onChanged?.() } catch (e) { notify(String(e.message || e), 'error') }
  }
  const remove = async (item) => {
    if (!window.confirm(`删除规则「${item.title}」？修订历史会保留。`)) return
    try { await apiPost('/api/touchstone/config/rules/delete', { workspaceId: wsId, id: item.id }); await load(); notify('已删除规则'); onChanged?.() } catch (e) { notify(String(e.message || e), 'error') }
  }
  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        <button className="ts-btn primary small" onClick={() => setForm({ title: '', content: '', trigger: 'always_on', keywordsText: '', enabled: true })}>+ 新增规则</button>
        <button className="ts-btn small" onClick={load}>刷新</button>
        <span className="ts-muted ts-small">always_on 每条步骤提示词都会注入；keywords 仅当命中步骤标题/目标/说明/菜单名时注入。</span>
      </div>
      {form ? (
        <div className="ts-card">
          <h3 className="ts-card-title">{form.id ? '编辑规则' : '新增规则'}</h3>
          <div className="ts-form-grid">
            <label>标题 *</label><input className="ts-input" value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} />
            <label>触发方式</label>
            <select className="ts-select" value={form.trigger || 'always_on'} onChange={e => setForm({ ...form, trigger: e.target.value })}>
              <option value="always_on">always_on（常驻注入）</option>
              <option value="keywords">keywords（关键词命中注入）</option>
            </select>
            {(form.trigger || 'always_on') === 'keywords' ? (<><label>关键词（逗号或换行分隔）</label><input className="ts-input" value={form.keywordsText || ''} onChange={e => setForm({ ...form, keywordsText: e.target.value })} /></>) : null}
            <label>内容 *</label><textarea className="ts-textarea" rows={5} value={form.content || ''} onChange={e => setForm({ ...form, content: e.target.value })} />
            <label>启用</label><input type="checkbox" checked={form.enabled !== false} onChange={e => setForm({ ...form, enabled: e.target.checked })} />
          </div>
          <div className="ts-row ts-space-top">
            <button className="ts-btn primary" onClick={save}>保存</button>
            <button className="ts-btn" onClick={() => setForm(null)}>取消</button>
          </div>
        </div>
      ) : null}
      {items.map(item => {
        const revs = revisions.filter(r => r.ruleId === item.id)
        return (
          <div className="ts-card" key={item.id}>
            <div className="ts-row">
              <strong>{item.title}</strong>
              <Badge tone={item.enabled ? 'ok' : ''}>{item.enabled ? '启用' : '停用'}</Badge>
              <Badge>{item.trigger === 'keywords' ? `关键词：${(item.keywords || []).join('、') || '未设置'}` : 'always_on'}</Badge>
              <span className="ts-muted ts-small">修订 {revs.length || item.revision || 1} · {fmtTime(item.updatedAt)}</span>
              <span style={{ flex: 1 }} />
              {revs.length ? <button className="ts-btn small" onClick={() => setShowRevisions(showRevisions === item.id ? null : item.id)}>{showRevisions === item.id ? '收起修订' : `修订历史（${revs.length}）`}</button> : null}
              <button className="ts-btn small" onClick={() => setForm({ ...item, keywordsText: (item.keywords || []).join(', ') })}>编辑</button>
              <button className="ts-btn small" onClick={() => toggle(item)}>{item.enabled ? '停用' : '启用'}</button>
              <button className="ts-btn small danger" onClick={() => remove(item)}>删除</button>
            </div>
            <div className="ts-small ts-space-top" style={{ whiteSpace: 'pre-wrap' }}>{item.content}</div>
            {showRevisions === item.id ? (
              <div className="ts-space-top">
                {revs.map(r => (
                  <div className="ts-row ts-small" key={r.id} style={{ alignItems: 'flex-start' }}>
                    <Badge>{String(r.action || '').toUpperCase()}</Badge>
                    <span className="ts-muted">v{r.version} · {fmtTime(r.createdAt)} · {r.changedBy || '-'}</span>
                    <span style={{ flex: 1 }} />
                    <details style={{ maxWidth: '60%' }}><summary>{r.title}</summary><div style={{ whiteSpace: 'pre-wrap' }}>{r.content}</div></details>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )
      })}
      {!items.length && !form ? <div className="ts-empty">规则库为空。</div> : null}
    </div>
  )
}

// ---------------- 项目菜单 ----------------
function MenusTab({ wsId, notify, onChanged, accounts }) {
  const [data, setData] = useState(null)
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)
  const [apiPath, setApiPath] = useState('/prod-api/system/menu/list')
  const [accountId, setAccountId] = useState('')
  const [syncing, setSyncing] = useState(false)
  const load = useCallback(async (kw = keyword, p = page) => {
    try {
      const res = await apiGet('/api/touchstone/config/menus', { workspaceId: wsId, keyword: kw, page: p, pageSize: 50 })
      setData(res); setApiPath(res.apiPath || '/prod-api/system/menu/list')
      if (res.sync?.status === 'syncing') {
        setSyncing(true)
        setTimeout(() => { load(kw, p); onChanged?.() }, 1500)
      } else setSyncing(false)
    } catch (e) { notify(String(e.message || e), 'error') }
  }, [wsId, keyword, page, notify, onChanged])
  useEffect(() => { load('', 1) }, [wsId]) // eslint-disable-line
  const activeAccounts = (accounts || []).filter(a => a.isActive !== false)
  const startSync = async () => {
    try {
      await apiPost('/api/touchstone/config/menus/sync', { workspaceId: wsId, accountId: accountId || undefined, apiPath: apiPath.trim() || undefined })
      setSyncing(true); notify('已开始菜单同步：dsh 会话登录 → 抓取菜单 → 规则/AI 匹配')
      setTimeout(() => load(keyword, page), 1000); onChanged?.()
    } catch (e) { notify(String(e.message || e), 'error'); setSyncing(false) }
  }
  const sync = data?.sync || {}
  const summary = data?.summary || {}
  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / (data?.pageSize || 50)))
  return (
    <div className="ts-pane">
      <div className="ts-card">
        <h3 className="ts-card-title">菜单同步</h3>
        <div className="ts-row">
          <Badge tone={sync.status === 'done' ? 'ok' : sync.status === 'failed' ? 'err' : sync.status === 'syncing' ? 'warn' : ''}>{sync.status || 'idle'}{sync.stage ? ` · ${sync.stage}` : ''}</Badge>
          {sync.message ? <span className="ts-small">{sync.message}</span> : null}
          {sync.syncedAt ? <span className="ts-muted ts-small">上次同步 {fmtTime(sync.syncedAt)} · 账号 {sync.sourceAccount || '-'}</span> : null}
        </div>
        <div className="ts-row ts-space-top">
          <label className="ts-small">登录账号</label>
          <select className="ts-select" value={accountId} onChange={e => setAccountId(e.target.value)}>
            <option value="">默认第一个启用账号</option>
            {activeAccounts.map(a => <option key={a.id} value={a.id}>{a.roleLabel || a.username}（{a.username}）</option>)}
          </select>
          <label className="ts-small">菜单接口路径</label>
          <input className="ts-input ts-mono" style={{ flex: 1, minWidth: 220 }} value={apiPath} onChange={e => setApiPath(e.target.value)} />
          <button className="ts-btn primary small" disabled={syncing} onClick={startSync}>{syncing ? '同步中…' : '同步菜单'}</button>
          <button className="ts-btn small" onClick={() => load(keyword, page)}>刷新</button>
        </div>
        <div className="ts-muted ts-small ts-space-top">
          流程：dsh 会话（CUA/浏览器工具）登录被测系统并回传 token → 插件 HTTP 抓取菜单接口 → 规则 + AI 匹配未绑定 page_path 的步骤并直接写回当前生效版本。规则 {sync.matchedRule ?? 0} / AI {sync.matchedAi ?? 0} / 菜单 {sync.menuCount ?? (data?.items?.length || 0)}；步骤绑定 {summary.boundSteps ?? sync.boundSteps ?? 0}/{summary.totalSteps ?? sync.totalSteps ?? 0}，过期 {summary.staleCount ?? 0}。
        </div>
      </div>
      {summary.staleSteps?.length ? (
        <div className="ts-card">
          <h3 className="ts-card-title">页面地址可能已过期（不在菜单中）</h3>
          <div className="ts-col">
            {summary.staleSteps.slice(0, 20).map(s => (
              <div className="ts-row ts-small" key={`${s.bizlineId}-${s.stepId}`}>
                <Badge>{s.lineCode} {s.lineName}</Badge>
                <span>{s.title}</span>
                <span className="ts-mono ts-muted">{s.pagePath}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="ts-card">
        <div className="ts-row" style={{ marginBottom: 8 }}>
          <h3 className="ts-card-title" style={{ margin: 0 }}>菜单页（{data?.total ?? 0}）</h3>
          <input className="ts-input" style={{ width: 240 }} placeholder="搜索菜单链/名称/路由/组件" value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { setPage(1); load(keyword, 1) } }} />
          <button className="ts-btn small" onClick={() => { setPage(1); load(keyword, 1) }}>搜索</button>
          <span style={{ flex: 1 }} />
          <button className="ts-btn small" disabled={page <= 1} onClick={() => { const p = page - 1; setPage(p); load(keyword, p) }}>上一页</button>
          <span className="ts-small">{page}/{totalPages}</span>
          <button className="ts-btn small" disabled={page >= totalPages} onClick={() => { const p = page + 1; setPage(p); load(keyword, p) }}>下一页</button>
        </div>
        <div className="ts-col">
          {(data?.items || []).map(m => (
            <div className="ts-row ts-small" key={m.id}>
              <span className="ts-mono">{m.routePath}</span>
              <strong>{m.name}</strong>
              <span className="ts-muted">{m.menuChain}</span>
              {m.isHidden ? <Badge>隐藏</Badge> : null}
              <span className="ts-muted ts-mono" style={{ marginLeft: 'auto' }}>{m.component}</span>
            </div>
          ))}
          {!(data?.items || []).length ? <div className="ts-empty">暂无菜单数据，点击“同步菜单”。</div> : null}
        </div>
      </div>
    </div>
  )
}

// ---------------- 配置中心壳 ----------------
export function ConfigPanel({ wsId, notify, onChanged }) {
  const [sub, setSub] = useState('environments')
  const [accounts, setAccounts] = useState([])
  const loadAccounts = useCallback(async () => {
    if (!wsId) return
    try { const data = await apiGet('/api/touchstone/config/accounts', { workspaceId: wsId }); setAccounts(data.items || []) } catch { /* ignore */ }
  }, [wsId])
  useEffect(() => { loadAccounts() }, [loadAccounts, sub])
  if (!wsId) return <div className="ts-pane"><div className="ts-empty">请先选择或创建工作区。</div></div>
  const tabs = [
    ['environments', '被测地址'], ['accounts', '测试账号本'], ['materials', '测试素材库'],
    ['menus', '项目菜单'], ['domains', '业务域'], ['rules', '项目规则'],
  ]
  return (
    <div className="ts-pane">
      <div className="ts-row" style={{ marginBottom: 10 }}>
        {tabs.map(([key, label]) => (
          <button key={key} className={`ts-btn small ${sub === key ? 'primary' : ''}`} onClick={() => setSub(key)}>{label}</button>
        ))}
      </div>
      {sub === 'environments' ? <EnvironmentsTab wsId={wsId} notify={notify} onChanged={onChanged} /> : null}
      {sub === 'accounts' ? <AccountsTab wsId={wsId} notify={notify} onChanged={onChanged} /> : null}
      {sub === 'materials' ? <MaterialsTab wsId={wsId} notify={notify} onChanged={onChanged} /> : null}
      {sub === 'menus' ? <MenusTab wsId={wsId} notify={notify} onChanged={onChanged} accounts={accounts} /> : null}
      {sub === 'domains' ? <DomainsTab wsId={wsId} notify={notify} onChanged={onChanged} /> : null}
      {sub === 'rules' ? <RulesTab wsId={wsId} notify={notify} onChanged={onChanged} /> : null}
    </div>
  )
}
