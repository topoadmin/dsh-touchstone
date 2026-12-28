// src/constants.js
var DATA_DIR = ".dsh-touchstone";
var GUIDE_TEXT = `\u5F53\u7528\u6237\u63D0\u5230\u8BD5\u91D1\u77F3\u3001\u4E1A\u52A1\u7EBF\u6D4B\u8BD5\u3001\u6D4B\u8BD5\u6B65\u9AA4\u3001\u9879\u76EE\u914D\u7F6E\uFF08\u88AB\u6D4B\u5730\u5740/\u6D4B\u8BD5\u8D26\u53F7\u672C/\u6D4B\u8BD5\u7D20\u6750\u5E93/\u9879\u76EE\u83DC\u5355/\u4E1A\u52A1\u57DF/\u9879\u76EE\u89C4\u5219\uFF09\u3001\u53D1\u8D77/\u67E5\u770B/\u53D6\u6D88\u6D4B\u8BD5\u8FD0\u884C\u3001\u81EA\u6108\u5EFA\u8BAE\u6216 Git \u4EE3\u7801\u53D8\u66F4\u540C\u6B65\u65F6\uFF0C\u4F7F\u7528 touchstone_ \u7CFB\u5217\u5DE5\u5177\u3002\u8D26\u53F7\u5217\u8868\u5DE5\u5177\u4E0D\u8FD4\u56DE\u5BC6\u7801\uFF0C\u5BC6\u7801\u53EA\u4FDD\u5B58\u5728\u672C\u5730 secrets.local.json\u3002\u4FEE\u6539\u4E1A\u52A1\u7EBF\u6B65\u9AA4\u524D\u5FC5\u987B\u5148\u8C03\u7528 touchstone_bizline_get \u8BFB\u53D6\u6700\u65B0\u7248\u672C\u4E0E\u5E26 id \u7684\u6B65\u9AA4\uFF0C\u518D\u7528 touchstone_bizline_apply_steps \u57FA\u4E8E base_version \u63D0\u4EA4\u65B0\u7248\u672C\uFF08\u53EA\u505A\u6700\u5C0F\u4FEE\u6539\uFF0C\u672A\u63D0\u53CA\u7684\u6B65\u9AA4\u4FDD\u7559\u539F id\uFF09\u3002\u5199\u5165\u4F1A\u751F\u6210\u201C\u5F85\u542F\u7528\u7248\u672C\u201D\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u751F\u6548\uFF1B\u751F\u6548\u7248\u672C\u7531\u7528\u6237\u5728\u754C\u9762\u6216\u4EBA\u5DE5\u547D\u4EE4\u4E2D\u5207\u6362\u3002`;
var SKILL_DESCRIPTION = "\u8BD5\u91D1\u77F3\uFF08\u5343\u9524\u767E\u6D4B \xB7 \u771F\u91D1\u81EA\u73B0\uFF09\u7684\u4F7F\u7528\u8BF4\u660E\uFF1A\u5982\u4F55\u8BFB\u53D6\u3001\u4FEE\u6539\u3001\u8FD0\u884C\u548C\u540C\u6B65\u4E1A\u52A1\u7EBF\u6B65\u9AA4\u3002";
var SKILL_CONTENT = `# \u8BD5\u91D1\u77F3\u4E1A\u52A1\u7EBF\u6B65\u9AA4\u7F16\u8F91\u4E0E\u8FD0\u884C

## \u6570\u636E\u4F4D\u7F6E
\u6BCF\u4E2A dsh \u5DE5\u4F5C\u533A\u5BF9\u5E94\u4E00\u4E2A\u6D4B\u8BD5\u9879\u76EE\uFF0C\u6570\u636E\u4FDD\u5B58\u5728\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55 \`.dsh-touchstone/\` \u4E0B\uFF0C\u968F Git \u5171\u4EAB\u3002

## \u6B65\u9AA4\u5B57\u6BB5
- \`title\` \u6B65\u9AA4\u6807\u9898
- \`goal\` \u76EE\u6807\uFF08\u4E1A\u52A1\u8BED\u8A00\uFF09
- \`description\` \u64CD\u4F5C\u8BF4\u660E
- \`expected\` \u9A8C\u6536\u6807\u51C6\uFF08\u53EF\u89C2\u5BDF\u7684\u4E1A\u52A1\u7ED3\u679C\uFF09
- \`menu_name\` / \`entry_name\` / \`button_name\` \u9875\u9762\u5165\u53E3\u7EBF\u7D22\uFF08\u53EF\u9009\uFF09
- \`stage\` \u9636\u6BB5\uFF1A\`prepare\` / \`check\` / \`test\`\uFF08\u9ED8\u8BA4 test\uFF09
- \`page_path\` \u9875\u9762\u5730\u5740/\u7AD9\u5185\u8DEF\u7531\uFF08\u53EF\u9009\uFF09
- \`material_ids\` \u7ED1\u5B9A\u7684\u6D4B\u8BD5\u7D20\u6750 id \u5217\u8868\uFF08\u53EF\u9009\uFF09
- \`exec.kind\` \u6267\u884C\u901A\u9053\uFF1A\`session\`\uFF08dsh \u4F1A\u8BDD\u6267\u884C\uFF0C\u9ED8\u8BA4\uFF09\u6216 \`terminal\`\uFF08dsh \u7EC8\u7AEF\u811A\u672C\uFF0C\u9700\u63D0\u4F9B \`exec.command\`\uFF09

## \u9879\u76EE\u914D\u7F6E
- \u914D\u7F6E\u4FDD\u5B58\u5728\u5DE5\u4F5C\u533A \`.dsh-touchstone/config/\`\uFF08environments/accounts/materials/domains/rules.json\uFF09\u4E0E \`menus.json\`\uFF1B\u8D26\u53F7\u5BC6\u7801\u53EA\u5B58\u672C\u5730 \`secrets.local.json\`\uFF08\u4E0D\u5165 Git\uFF09\u3002
- \u53EA\u8BFB\u5DE5\u5177\uFF1A\`touchstone_config_summary\`\u3001\`touchstone_environment_list\`\u3001\`touchstone_account_list\`\u3001\`touchstone_material_list\`\u3001\`touchstone_menu_list\`\u3001\`touchstone_rule_list\`\u3002\u4FEE\u6539\u914D\u7F6E\u7531\u7528\u6237\u5728\u300C\u9879\u76EE\u914D\u7F6E\u300D\u9875\u7B7E\u64CD\u4F5C\u3002

## \u7F16\u8F91\u89C4\u5219
1. \u4FEE\u6539\u524D\u5FC5\u987B\u5148 \`touchstone_bizline_get\` \u83B7\u53D6\u5F53\u524D\u6700\u65B0\u7248\u672C\u4E0E\u5E26 \`id\` \u7684\u5B8C\u6574\u6B65\u9AA4\u3002
2. \u53EA\u505A\u6700\u5C0F\u4FEE\u6539\uFF1A\u7528\u6237\u6CA1\u63D0\u5230\u7684\u6B65\u9AA4\u539F\u6837\u4FDD\u7559\uFF08\u542B \`id\`\u3001\u5B57\u6BB5\u987A\u5E8F\uFF09\uFF1B\u65B0\u589E\u6B65\u9AA4\u53EF\u4EE5\u4E0D\u586B \`id\`\uFF0C\u7531\u63D2\u4EF6\u5206\u914D\u3002
3. \u8C03\u7528 \`touchstone_bizline_apply_steps\` \u65F6\u4F20\u5165 \`bizline_id\`\u3001\`base_version\`\uFF08\u521A\u8BFB\u5230\u7684 latestVersion\uFF09\u3001\u5B8C\u6574 \`steps\` \u6570\u7EC4\u548C\u4E00\u53E5 \`note\`\u3002
4. \u5199\u5165\u6210\u529F\u540E\u662F\u201C\u5F85\u542F\u7528\u7248\u672C\u201D\uFF0C\u8FD0\u884C\u9ED8\u8BA4\u4ECD\u4F7F\u7528\u751F\u6548\u7248\u672C\uFF1B\u5982\u9700\u5207\u6362\u751F\u6548\u7248\u672C\uFF0C\u8BF7\u63D0\u793A\u7528\u6237\u5728\u754C\u9762\u70B9\u51FB\u201C\u8BBE\u4E3A\u751F\u6548\u201D\u6216\u4F7F\u7528\u547D\u4EE4 \`/touchstone-activate\`\u3002
5. \u4E0D\u8981\u5F31\u5316\u9A8C\u6536\u6807\u51C6\uFF08\u5982\u628A expected \u6E05\u7A7A\uFF09\u6765\u8BA9\u6B65\u9AA4\u901A\u8FC7\u3002

## \u8FD0\u884C\u4E0E\u7ED3\u679C
- \u7528 \`touchstone_run_start\` \u53D1\u8D77\u8FD0\u884C\uFF08\u9ED8\u8BA4\u751F\u6548\u7248\u672C\uFF1B\u53EF\u6307\u5B9A version \u7528\u5F85\u542F\u7528\u7248\u672C\u8DD1\u4E00\u6B21\uFF09\uFF0C\u8FD4\u56DE runId\u3002
- \u7528 \`touchstone_run_get\` \u6216 \`touchstone_run_wait\` \u67E5\u770B\u8FDB\u5EA6\u4E0E\u7ED3\u679C\u3002
- \u5931\u8D25\u540E\u63D2\u4EF6\u4F1A\u81EA\u52A8\u751F\u6210\u81EA\u6108\u5EFA\u8BAE\uFF08\u5F85\u542F\u7528\u7248\u672C\uFF09\uFF0C\u53EF\u7528 \`touchstone_heal_proposals\` \u67E5\u770B\u3002
- \u7528 \`touchstone_git_sync\` \u5BF9\u6BD4\u4E0A\u6B21\u540C\u6B65\u70B9\u4E4B\u540E\u7684 Git \u63D0\u4EA4\u5E76\u5206\u6790\u53D7\u5F71\u54CD\u4E1A\u52A1\u7EBF\u3002

## \u793A\u4F8B
\u7528\u6237\uFF1A\u201C\u7ED9\u8BA2\u5355\u7BA1\u7406\u4E1A\u52A1\u7EBF\u52A0\u4E00\u6B65\uFF1A\u70B9\u51FB\u5BFC\u51FA\u540E\u68C0\u67E5\u4E0B\u8F7D\u6587\u4EF6\u5B58\u5728\u201D
1. \`touchstone_bizline_get({ bizline_id })\` \u8BFB\u53D6\u6700\u65B0\u7248\u672C\uFF08\u5982 v3\uFF09\u548C\u6B65\u9AA4\u3002
2. \u5728 steps \u672B\u5C3E\u52A0\u5165\u65B0\u6B65\u9AA4\uFF08exec.kind=session\uFF0Cgoal/expected \u5199\u6E05\u695A\uFF09\u3002
3. \`touchstone_bizline_apply_steps({ bizline_id, base_version: 3, steps, note: "\u65B0\u589E\u5BFC\u51FA\u6821\u9A8C\u6B65\u9AA4" })\`\u3002
4. \u56DE\u590D\uFF1A\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v4\uFF0C\u9700\u5728\u754C\u9762\u786E\u8BA4\u540E\u751F\u6548\u3002
`;

// src/store.js
import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rename, unlink, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
var locks = /* @__PURE__ */ new Map();
async function withLock(key, fn) {
  const prev = locks.get(key) ?? Promise.resolve();
  let release;
  const next = new Promise((resolve3) => {
    release = resolve3;
  });
  locks.set(key, prev.then(() => next));
  await prev;
  try {
    return await fn();
  } finally {
    release();
    if (locks.get(key) === next) locks.delete(key);
  }
}
async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
function dataDir(workspaceDir) {
  return join(workspaceDir, DATA_DIR);
}
function bizlinesDir(ws) {
  return join(dataDir(ws), "bizlines");
}
function versionsDir(ws, bizlineId) {
  return join(dataDir(ws), "versions", bizlineId);
}
function runsDir(ws) {
  return join(dataDir(ws), "runs");
}
function runDir(ws, runId) {
  return join(runsDir(ws), runId);
}
function syncFile(ws) {
  return join(dataDir(ws), "sync.json");
}
function projectFile(ws) {
  return join(dataDir(ws), "project.json");
}
function bizlineFile(ws, id) {
  return join(bizlinesDir(ws), `${id}.json`);
}
function versionFile(ws, bizlineId, version) {
  return join(versionsDir(ws, bizlineId), `v${version}.json`);
}
async function readJson(path, fallback = null) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    if (error?.code === "ENOENT") return fallback;
    throw error;
  }
}
async function writeJsonAtomic(path, value) {
  await mkdir(join(path, ".."), { recursive: true });
  const tmp = `${path}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await rename(tmp, path);
}
async function ensureProject(ws) {
  await mkdir(bizlinesDir(ws), { recursive: true });
  await mkdir(join(dataDir(ws), "versions"), { recursive: true });
  await mkdir(runsDir(ws), { recursive: true });
  let project = await readJson(projectFile(ws));
  if (!project) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    project = {
      version: 1,
      createdAt: now,
      updatedAt: now,
      settings: {
        runConcurrency: 1,
        stepTimeoutMs: 3e5,
        healEnabled: true,
        maxHealPerRun: 1
      }
    };
    await writeJsonAtomic(projectFile(ws), project);
  }
  return project;
}
async function getProject(ws) {
  return await readJson(projectFile(ws)) ?? await ensureProject(ws);
}
var StoreError = class extends Error {
  constructor(message, code = "INVALID", details) {
    super(message);
    this.code = code;
    this.details = details;
  }
};
var STEP_STRING_FIELDS = ["title", "goal", "menu_name", "entry_name", "button_name", "description", "expected", "page_path"];
function normalizeStringIds(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value) {
    if (raw === null || raw === void 0 || typeof raw === "boolean") continue;
    const id = String(raw).trim();
    if (id && !out.includes(id)) out.push(id);
  }
  return out;
}
function normalizePrerequisites(value) {
  const out = [];
  if (!Array.isArray(value)) return out;
  const seen = /* @__PURE__ */ new Set();
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const key = String(item.key ?? "").trim().slice(0, 64);
    const label = String(item.label ?? "").trim().slice(0, 300);
    if (!key || !label || seen.has(key)) continue;
    seen.add(key);
    const where = item.where_to_add && typeof item.where_to_add === "object" ? item.where_to_add : item.whereToAdd && typeof item.whereToAdd === "object" ? item.whereToAdd : {};
    out.push({
      key,
      label,
      kind: String(item.kind ?? "data").trim() || "data",
      strategy: String(item.strategy ?? "check").trim() || "check",
      required: item.required !== void 0 ? Boolean(item.required) : true,
      where_to_add: {
        page_path: String(where.page_path ?? where.pagePath ?? "").trim(),
        menu_name: String(where.menu_name ?? where.menuName ?? "").trim(),
        hint: String(where.hint ?? "").trim()
      }
    });
  }
  return out;
}
function validateStepStages(steps, prerequisites = []) {
  const order = { prepare: 0, check: 1, test: 2 };
  let seenTest = false;
  let last = -1;
  const known = new Set((prerequisites ?? []).map((x) => String(x?.key ?? "")).filter(Boolean));
  for (const [idx, step] of (steps ?? []).entries()) {
    const stage = ["prepare", "check", "test"].includes(step.stage) ? step.stage : "test";
    if (stage === "test") seenTest = true;
    else if (seenTest) throw new StoreError(`\u7B2C ${idx + 1} \u6B65\uFF08${step.title}\uFF09\u7684 ${stage} \u9636\u6BB5\u5FC5\u987B\u6392\u5728\u4E1A\u52A1\u6D4B\u8BD5\u6B65\u9AA4\u4E4B\u524D`);
    if (order[stage] < last) throw new StoreError(`\u7B2C ${idx + 1} \u6B65\uFF08${step.title}\uFF09\u7684\u9636\u6BB5\u987A\u5E8F\u5E94\u4E3A prepare \u2192 check \u2192 test`);
    last = order[stage];
    if (stage === "prepare" || stage === "check") {
      const keyField = stage === "prepare" ? "provides" : "checks";
      const rawKeys = step.data_meta?.[keyField];
      const keys = Array.isArray(rawKeys) ? rawKeys : rawKeys ? [rawKeys] : [];
      for (const key of keys) {
        const k = String(key ?? "").trim();
        if (k && !known.has(k)) throw new StoreError(`\u7B2C ${idx + 1} \u6B65\uFF08${step.title}\uFF09\u5F15\u7528\u7684\u524D\u7F6E\u6570\u636E key\u300C${k}\u300D\u672A\u5728\u4E1A\u52A1\u7EBF prerequisites \u4E2D\u58F0\u660E`);
      }
    }
  }
}
function normalizeSteps(input, previousSteps = []) {
  if (!Array.isArray(input)) throw new StoreError("steps \u5FC5\u987B\u662F\u6570\u7EC4");
  const prevById = new Map((previousSteps ?? []).map((step) => [step.id, step]));
  const usedIds = /* @__PURE__ */ new Set();
  const steps = input.map((raw, index) => {
    if (!raw || typeof raw !== "object") throw new StoreError(`\u7B2C ${index + 1} \u4E2A\u6B65\u9AA4\u5FC5\u987B\u662F\u5BF9\u8C61`);
    let id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : "";
    if (!id || usedIds.has(id)) {
      const base = prevById.get(id) ? id : `st_${randomUUID().replaceAll("-", "").slice(0, 10)}`;
      id = usedIds.has(base) ? `st_${randomUUID().replaceAll("-", "").slice(0, 10)}` : base;
    }
    usedIds.add(id);
    const step = { id };
    for (const field of STEP_STRING_FIELDS) step[field] = typeof raw[field] === "string" ? raw[field] : "";
    if (!step.title) step.title = `\u6B65\u9AA4 ${index + 1}`;
    step.stage = ["prepare", "check", "test"].includes(raw.stage) ? raw.stage : "test";
    step.material_ids = normalizeStringIds(raw.material_ids ?? raw.materialIds);
    step.data_meta = raw.data_meta && typeof raw.data_meta === "object" ? raw.data_meta : {};
    const execRaw = raw.exec && typeof raw.exec === "object" ? raw.exec : {};
    const kind = execRaw.kind === "terminal" ? "terminal" : "session";
    const exec = { kind };
    if (kind === "terminal") {
      exec.command = typeof execRaw.command === "string" ? execRaw.command.trim() : "";
      if (!exec.command) throw new StoreError(`\u6B65\u9AA4\u300C${step.title}\u300D\u4F7F\u7528\u7EC8\u7AEF\u901A\u9053\u4F46\u6CA1\u6709\u586B\u5199\u6267\u884C\u547D\u4EE4`);
      if (Number.isFinite(Number(execRaw.timeoutMs)) && Number(execRaw.timeoutMs) > 0) exec.timeoutMs = Number(execRaw.timeoutMs);
    } else {
      const prevExec = prevById.get(id)?.exec;
      if (typeof execRaw.command === "string" && execRaw.command.trim()) exec.command = execRaw.command.trim();
      else if (prevExec?.command) exec.command = prevExec.command;
      if (Number.isFinite(Number(execRaw.timeoutMs)) && Number(execRaw.timeoutMs) > 0) exec.timeoutMs = Number(execRaw.timeoutMs);
    }
    step.exec = exec;
    return step;
  });
  return steps;
}
function diffSteps(oldSteps = [], newSteps = []) {
  const oldMap = new Map(oldSteps.map((s) => [s.id, s]));
  const newMap = new Map(newSteps.map((s) => [s.id, s]));
  const added = [];
  const removed = [];
  const modified = [];
  for (const step of newSteps) {
    const old = oldMap.get(step.id);
    if (!old) {
      added.push({ id: step.id, title: step.title });
      continue;
    }
    const fields = [];
    for (const field of [...STEP_STRING_FIELDS, "stage"]) {
      if ((old[field] ?? "") !== (step[field] ?? "")) fields.push(field);
    }
    if (JSON.stringify(old.data_meta ?? {}) !== JSON.stringify(step.data_meta ?? {})) fields.push("data_meta");
    if (JSON.stringify(old.material_ids ?? []) !== JSON.stringify(step.material_ids ?? [])) fields.push("material_ids");
    if (JSON.stringify(old.exec ?? {}) !== JSON.stringify(step.exec ?? {})) fields.push("exec");
    if (fields.length) modified.push({ id: step.id, title: step.title, fields });
  }
  for (const step of oldSteps) {
    if (!newMap.has(step.id)) removed.push({ id: step.id, title: step.title });
  }
  const oldOrder = oldSteps.map((s) => s.id).filter((id) => newMap.has(id));
  const newOrder = newSteps.map((s) => s.id).filter((id) => oldMap.has(id));
  const reordered = oldOrder.join(",") !== newOrder.join(",");
  const changed = added.length + removed.length + modified.length > 0 || reordered;
  return { changed, added, removed, modified, reordered };
}
function summarizeDiff(diff) {
  const parts = [];
  if (diff.added.length) parts.push(`\u65B0\u589E ${diff.added.length} \u6B65`);
  if (diff.removed.length) parts.push(`\u5220\u9664 ${diff.removed.length} \u6B65`);
  if (diff.modified.length) parts.push(`\u4FEE\u6539 ${diff.modified.length} \u6B65`);
  if (diff.reordered) parts.push("\u8C03\u6574\u987A\u5E8F");
  return parts.length ? parts.join("\uFF0C") : "\u65E0\u6B65\u9AA4\u53D8\u5316";
}
async function listBizlines(ws) {
  await ensureProject(ws);
  const dir = bizlinesDir(ws);
  const files = (await readdir(dir)).filter((name2) => name2.endsWith(".json"));
  const metas = [];
  for (const file of files) {
    const meta = await readJson(join(dir, file));
    if (meta && !meta.deletedAt) metas.push(meta);
  }
  metas.sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || String(a.domain || "").localeCompare(String(b.domain || "")) || String(a.code || "").localeCompare(String(b.code || "")) || String(a.name).localeCompare(String(b.name)));
  return metas;
}
async function listRecycleBizlines(ws) {
  await ensureProject(ws);
  const dir = bizlinesDir(ws);
  const files = (await readdir(dir).catch(() => [])).filter((name2) => name2.endsWith(".json"));
  const deleted = [];
  for (const file of files) {
    const meta = await readJson(join(dir, file));
    if (meta?.deletedAt) deleted.push(meta);
  }
  deleted.sort((a, b) => String(b.deletedAt || "").localeCompare(String(a.deletedAt || "")));
  return deleted;
}
async function getBizline(ws, bizlineId) {
  const meta = await readJson(bizlineFile(ws, bizlineId));
  if (!meta) throw new StoreError(`\u4E1A\u52A1\u7EBF\u4E0D\u5B58\u5728\uFF1A${bizlineId}`, "NOT_FOUND");
  return meta;
}
async function saveBizline(ws, meta) {
  meta.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  await writeJsonAtomic(bizlineFile(ws, meta.id), meta);
  return meta;
}
async function readVersion(ws, bizlineId, version) {
  const data = await readJson(versionFile(ws, bizlineId, version));
  if (!data) throw new StoreError(`\u7248\u672C\u4E0D\u5B58\u5728\uFF1A${bizlineId} v${version}`, "NOT_FOUND");
  return data;
}
async function listVersions(ws, bizlineId) {
  const dir = versionsDir(ws, bizlineId);
  if (!await exists(dir)) return [];
  const files = (await readdir(dir)).filter((name2) => /^v\d+\.json$/.test(name2));
  const versions = [];
  for (const file of files) {
    const data = await readJson(join(dir, file));
    if (data) versions.push(data);
  }
  versions.sort((a, b) => b.version - a.version);
  return versions;
}
async function createBizline(ws, input) {
  const name2 = String(input?.name ?? "").trim();
  if (!name2) throw new StoreError("\u4E1A\u52A1\u7EBF\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
  const steps = normalizeSteps(input.steps?.length ? input.steps : [{
    title: "\u6B65\u9AA4 1",
    goal: "\u8BF7\u8865\u5145\u8FD9\u4E00\u6B65\u8981\u9A8C\u8BC1\u7684\u4E1A\u52A1\u76EE\u6807",
    description: "",
    expected: "",
    stage: "test",
    exec: { kind: "session" }
  }]);
  return withLock(`${ws}:bizline:new`, async () => {
    await ensureProject(ws);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = `bl_${randomUUID().replaceAll("-", "").slice(0, 10)}`;
    const prerequisites = normalizePrerequisites(input.prerequisites);
    validateStepStages(steps, prerequisites);
    const existingMetas = await listBizlines(ws);
    let code = String(input.code ?? "").trim();
    if (!code) {
      let max = 0;
      for (const m of existingMetas) {
        const match = /^R(\d+)$/i.exec(String(m.code || ""));
        if (match) max = Math.max(max, Number(match[1]));
      }
      code = `R${String(max + 1).padStart(2, "0")}`;
    }
    const maxSort = existingMetas.reduce((acc, m) => Math.max(acc, Number(m.sortOrder ?? 0)), 0);
    const meta = {
      id,
      code,
      name: name2,
      domain: String(input.domain ?? "").trim() || "\u672A\u5206\u7EC4",
      domainCode: String(input.domainCode ?? "").trim(),
      description: String(input.description ?? "").trim(),
      dependencies: String(input.dependencies ?? "").trim(),
      criteria: String(input.criteria ?? "").trim(),
      cleanup: String(input.cleanup ?? "").trim(),
      prerequisites,
      enabled: input.enabled !== void 0 ? Boolean(input.enabled) : true,
      sortOrder: Number.isFinite(Number(input.sortOrder)) ? Number(input.sortOrder) : maxSort + 1,
      deletedAt: null,
      deletedBy: "",
      createdAt: now,
      updatedAt: now,
      activeVersion: 1,
      latestVersion: 1,
      impacted: null,
      lastRun: null
    };
    const version = {
      bizlineId: id,
      version: 1,
      status: "active",
      source: input.source || "manual",
      note: String(input.note ?? "").trim() || "\u521D\u59CB\u7248\u672C",
      baseVersion: null,
      createdAt: now,
      createdBy: input.createdBy || "user",
      steps,
      analysis: null
    };
    await writeJsonAtomic(versionFile(ws, id, 1), version);
    await saveBizline(ws, meta);
    return { bizline: meta, version, diff: { changed: true, added: steps.map((s) => ({ id: s.id, title: s.title })), removed: [], modified: [], reordered: false } };
  });
}
async function applySteps(ws, options) {
  const { bizlineId, baseVersion, steps, note, source = "manual", createdBy = "user", analysis = null } = options;
  if (!bizlineId) throw new StoreError("\u7F3A\u5C11 bizline_id");
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    if (meta.deletedAt) throw new StoreError("\u4E1A\u52A1\u7EBF\u5728\u56DE\u6536\u7AD9\u4E2D\uFF0C\u8BF7\u5148\u6062\u590D\u540E\u518D\u7F16\u8F91", "INVALID");
    const latest = await readVersion(ws, bizlineId, meta.latestVersion);
    const base = Number(baseVersion);
    if (!Number.isInteger(base)) throw new StoreError("base_version \u5FC5\u987B\u662F\u6574\u6570");
    if (base !== meta.latestVersion) {
      throw new StoreError(`\u7248\u672C\u51B2\u7A81\uFF1A\u5F53\u524D\u6700\u65B0\u7248\u672C\u662F v${meta.latestVersion}\uFF0C\u8BF7\u5148\u91CD\u65B0\u8BFB\u53D6\u540E\u518D\u63D0\u4EA4`, "VERSION_CONFLICT", { latestVersion: meta.latestVersion });
    }
    const normalized = normalizeSteps(steps, latest.steps);
    validateStepStages(normalized, meta.prerequisites ?? []);
    const diff = diffSteps(latest.steps, normalized);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const nextVersion = meta.latestVersion + 1;
    const version = {
      bizlineId,
      version: nextVersion,
      status: "proposed",
      source,
      note: String(note ?? "").trim() || (source === "self_heal" ? "\u81EA\u6108\u5EFA\u8BAE" : source === "git" ? "Git \u5F71\u54CD\u8C03\u6574" : "\u4FEE\u6539\u6B65\u9AA4"),
      baseVersion: latest.version,
      createdAt: now,
      createdBy,
      steps: normalized,
      analysis
    };
    await writeJsonAtomic(versionFile(ws, bizlineId, nextVersion), version);
    meta.latestVersion = nextVersion;
    meta.updatedAt = now;
    await saveBizline(ws, meta);
    return { bizline: meta, version, diff, summary: summarizeDiff(diff) };
  });
}
async function activateVersion(ws, bizlineId, versionNumber) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    const target = await readVersion(ws, bizlineId, Number(versionNumber));
    if (target.status === "dismissed") throw new StoreError("\u8BE5\u7248\u672C\u5DF2\u88AB\u5FFD\u7565\uFF0C\u4E0D\u80FD\u8BBE\u4E3A\u751F\u6548");
    if (meta.activeVersion === target.version) return { bizline: meta, version: target };
    const previous = await readVersion(ws, bizlineId, meta.activeVersion);
    if (previous.status === "active") {
      previous.status = "archived";
      await writeJsonAtomic(versionFile(ws, bizlineId, previous.version), previous);
    }
    target.status = "active";
    target.activatedAt = (/* @__PURE__ */ new Date()).toISOString();
    await writeJsonAtomic(versionFile(ws, bizlineId, target.version), target);
    meta.activeVersion = target.version;
    meta.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    await saveBizline(ws, meta);
    return { bizline: meta, version: target, previousVersion: previous.version };
  });
}
async function dismissVersion(ws, bizlineId, versionNumber) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    const target = await readVersion(ws, bizlineId, Number(versionNumber));
    if (target.status === "active") throw new StoreError("\u751F\u6548\u7248\u672C\u4E0D\u80FD\u5FFD\u7565");
    if (target.status === "dismissed") return { bizline: meta, version: target };
    target.status = "dismissed";
    await writeJsonAtomic(versionFile(ws, bizlineId, target.version), target);
    return { bizline: meta, version: target };
  });
}
async function updateBizlineMeta(ws, bizlineId, patch) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    for (const field of ["name", "domain", "domainCode", "description", "dependencies", "criteria", "cleanup", "code"]) {
      if (patch[field] !== void 0) meta[field] = String(patch[field] ?? "").trim();
    }
    if (patch.enabled !== void 0) meta.enabled = Boolean(patch.enabled);
    if (patch.sortOrder !== void 0 && Number.isFinite(Number(patch.sortOrder))) meta.sortOrder = Number(patch.sortOrder);
    if (patch.prerequisites !== void 0) meta.prerequisites = normalizePrerequisites(patch.prerequisites);
    if (patch.name !== void 0 && !meta.name) throw new StoreError("\u4E1A\u52A1\u7EBF\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
    if (!meta.domain) meta.domain = "\u672A\u5206\u7EC4";
    await saveBizline(ws, meta);
    return meta;
  });
}
async function setBizlineEnabled(ws, bizlineId, enabled) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    if (meta.deletedAt) throw new StoreError("\u4E1A\u52A1\u7EBF\u5728\u56DE\u6536\u7AD9\u4E2D\uFF0C\u8BF7\u5148\u6062\u590D\u540E\u518D\u64CD\u4F5C", "INVALID");
    meta.enabled = Boolean(enabled);
    await saveBizline(ws, meta);
    return meta;
  });
}
async function deleteBizline(ws, bizlineId, options = {}) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    if (meta.deletedAt) return meta;
    meta.deletedAt = (/* @__PURE__ */ new Date()).toISOString();
    meta.deletedBy = String(options.by ?? "user");
    await saveBizline(ws, meta);
    return meta;
  });
}
async function restoreBizline(ws, bizlineId) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    meta.deletedAt = null;
    meta.deletedBy = "";
    await saveBizline(ws, meta);
    return meta;
  });
}
async function markImpacted(ws, bizlineId, impact) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId);
    meta.impacted = impact;
    await saveBizline(ws, meta);
    return meta;
  });
}
async function clearImpacted(ws, bizlineId) {
  return markImpacted(ws, bizlineId, null);
}
async function updateLastRun(ws, bizlineId, lastRun) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    try {
      const meta = await getBizline(ws, bizlineId);
      meta.lastRun = lastRun;
      await saveBizline(ws, meta);
    } catch {
    }
  });
}
async function readSync(ws) {
  return await readJson(syncFile(ws)) ?? { lastSyncCommit: null, lastSyncAt: null, lastBranch: null, lastResult: null };
}
async function writeSync(ws, data) {
  await writeJsonAtomic(syncFile(ws), data);
  return data;
}
async function createRunRecord(ws, run) {
  await mkdir(runDir(ws, run.id), { recursive: true });
  await writeJsonAtomic(join(runDir(ws, run.id), "run.json"), run);
  return run;
}
async function readRun(ws, runId) {
  const run = await readJson(join(runDir(ws, runId), "run.json"));
  if (!run) throw new StoreError(`\u8FD0\u884C\u8BB0\u5F55\u4E0D\u5B58\u5728\uFF1A${runId}`, "NOT_FOUND");
  return run;
}
async function saveRunRecord(ws, run) {
  await writeJsonAtomic(join(runDir(ws, run.id), "run.json"), run);
  return run;
}
async function listRuns(ws, bizlineId) {
  await ensureProject(ws);
  const dir = runsDir(ws);
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const runs = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const run = await readJson(join(dir, entry.name, "run.json"));
    if (run && (!bizlineId || run.bizlineId === bizlineId)) runs.push(run);
  }
  runs.sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)));
  return runs;
}
async function writeRunEvidence(ws, runId, filename, text) {
  const dir = join(runDir(ws, runId), "evidence");
  await mkdir(dir, { recursive: true });
  const path = join(dir, filename);
  await writeFile(path, String(text ?? "").slice(0, 3e5), "utf8");
  return `evidence/${filename}`;
}

// src/runner.js
import { mkdir as mkdir3, writeFile as writeFile3 } from "node:fs/promises";
import { join as join5 } from "node:path";

// src/analysis.js
import { randomUUID as randomUUID2 } from "node:crypto";
function resolveModelSelection(ctx, preferred) {
  for (const candidate of [preferred, ctx?.get?.("agentDefaultModel")?.currentSelection?.()]) {
    if (candidate && typeof candidate.provider === "string" && typeof candidate.model === "string" && candidate.provider && candidate.model) {
      const selection = { provider: candidate.provider, model: candidate.model };
      if (typeof candidate.reasoningEffort === "string" && candidate.reasoningEffort) {
        selection.reasoningEffort = candidate.reasoningEffort;
      }
      return selection;
    }
  }
  return void 0;
}
function makeUserMessage(text) {
  return {
    id: `ts-${randomUUID2()}`,
    role: "user",
    content: [{ type: "text", text }],
    source: { kind: "user" }
  };
}
function abortError(message = "\u64CD\u4F5C\u5DF2\u53D6\u6D88") {
  const error = new Error(message);
  error.name = "AbortError";
  return error;
}
function applyFullAccessPermission(ctx, session) {
  const permissionPresets = ctx.get("permissionPresets");
  if (permissionPresets?.set && permissionPresets.names?.includes("danger-full-access")) {
    permissionPresets.set(session, "danger-full-access");
    return;
  }
  session.append("permission/preset", { preset: "danger-full-access" });
  session.append("sandbox/mode", { mode: "danger-full-access" });
  session.append("approval/policy", { policy: "never" });
}
function sameDirectory(left, right) {
  const normalize = (value) => String(value ?? "").replace(/\//g, "\\").replace(/\\+$/, "").toLowerCase();
  const a = normalize(left);
  return a !== "" && a === normalize(right);
}
async function attachRunSessionToWorkspace(ctx, workspaceDir, sessionId) {
  try {
    const registry = ctx.get("workspaceRegistry");
    if (!registry?.list) return;
    for (const workspace of registry.list()) {
      const dir = registry.environments?.mainDirectory?.(workspace.defaultEnvironmentId);
      if (sameDirectory(dir, workspaceDir) && typeof workspace.attachSession === "function") {
        await workspace.attachSession(sessionId);
        return;
      }
    }
  } catch {
  }
}
async function createRunSession(ctx, workspaceDir, modelSelection) {
  const agents = ctx.get("agents");
  if (!agents) throw new Error("dsh agents \u670D\u52A1\u4E0D\u53EF\u7528");
  if (!modelSelection) throw new Error("\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF1A\u8BF7\u5148\u5728 dsh \u4E2D\u9009\u62E9\u9ED8\u8BA4\u6A21\u578B");
  const handle = await agents.create({
    meta: { cwd: workspaceDir },
    agentOptions: modelSelection
  });
  try {
    applyFullAccessPermission(ctx, handle.agent.session);
    await attachRunSessionToWorkspace(ctx, workspaceDir, handle.agent.id);
  } catch (error) {
    try {
      await handle.dispose();
    } catch {
    }
    throw error;
  }
  return handle;
}
async function runAgentTurn(ctx, agent, prompt, signal) {
  const texts = [];
  const toolCalls = [];
  let turnError = null;
  const off = ctx.on("session/event", (session, event) => {
    if (session !== agent.session) return;
    if (event.type === "assistant/message") {
      for (const item of event.data.message?.content ?? []) {
        if (item && item.type === "text") texts.push(item.text);
      }
    } else if (event.type === "tool/call") {
      toolCalls.push(event.data?.name);
    } else if (event.type === "turn/end" && event.data?.reason?.kind === "error") {
      turnError = event.data.reason.error ?? {};
    }
  });
  const onAbort = () => {
    try {
      agent.cancel({ kind: "user" });
    } catch {
    }
  };
  if (signal) {
    if (signal.aborted) {
      off();
      throw abortError();
    }
    signal.addEventListener("abort", onAbort, { once: true });
  }
  try {
    agent.followup(makeUserMessage(prompt));
    await agent.whenIdle();
    if (signal?.aborted) throw abortError();
    if (turnError) {
      const tags = [turnError.code, turnError.status ? `HTTP ${turnError.status}` : ""].filter(Boolean).join(" ");
      const detail = String(turnError.message || "\u672A\u77E5\u6A21\u578B\u9519\u8BEF");
      const error = new Error(`\u6A21\u578B\u8C03\u7528\u5931\u8D25${tags ? `\uFF08${tags}\uFF09` : ""}\uFF1A${detail}`);
      error.code = turnError.code || "MODEL_ERROR";
      throw error;
    }
    return { reply: texts.join("\n").trim(), toolCalls };
  } finally {
    off();
    if (signal) signal.removeEventListener("abort", onAbort);
  }
}
async function runAnalysisPrompt(ctx, options) {
  const { workspaceDir, prompt, modelSelection, signal } = options;
  const handle = await createRunSession(ctx, workspaceDir, modelSelection);
  try {
    const result = await runAgentTurn(ctx, handle.agent, prompt, signal);
    return result;
  } finally {
    try {
      await handle.dispose();
    } catch {
    }
  }
}
function extractJson(text) {
  if (typeof text !== "string") return void 0;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidates = [fenced?.[1], text];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const trimmed = candidate.trim();
    try {
      return JSON.parse(trimmed);
    } catch {
    }
    let start = candidate.indexOf("{");
    while (start !== -1) {
      let depth = 0;
      let inString = false;
      let escape = false;
      for (let i = start; i < candidate.length; i++) {
        const ch = candidate[i];
        if (inString) {
          if (escape) escape = false;
          else if (ch === "\\") escape = true;
          else if (ch === '"') inString = false;
          continue;
        }
        if (ch === '"') {
          inString = true;
          continue;
        }
        if (ch === "{") depth++;
        else if (ch === "}") {
          depth--;
          if (depth === 0) {
            try {
              return JSON.parse(candidate.slice(start, i + 1));
            } catch {
              break;
            }
          }
        }
      }
      start = candidate.indexOf("{", start + 1);
    }
  }
  return void 0;
}
function parseStepResult(reply) {
  const parsed = extractJson(reply);
  if (parsed && typeof parsed.passed === "boolean") {
    return {
      passed: parsed.passed,
      summary: typeof parsed.summary === "string" ? parsed.summary : "",
      details: typeof parsed.details === "string" ? parsed.details : ""
    };
  }
  return {
    passed: false,
    summary: "\u65E0\u6CD5\u89E3\u6790\u6B65\u9AA4\u6267\u884C\u7ED3\u8BBA",
    details: reply ? `\u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u4E0D\u662F\u9884\u671F\u7684\u7ED3\u8BBA JSON\uFF1A
${reply.slice(0, 2e3)}` : "\u6A21\u578B\u672A\u8FD4\u56DE\u5185\u5BB9",
    parseError: true
  };
}
function buildStepPrompt({ bizline, step, version, workspaceDir, contextBlock = "" }) {
  return `\u4EFB\u52A1\u7C7B\u578B\uFF1Astep_execution
\u4F60\u662F\u8BD5\u91D1\u77F3\uFF08Touchstone\uFF09\u7684\u6B65\u9AA4\u6267\u884C\u52A9\u624B\u3002\u8BF7\u5728\u5F53\u524D\u5DE5\u4F5C\u76EE\u5F55\u5B8C\u6210\u4E0B\u9762\u7684\u6D4B\u8BD5\u6B65\u9AA4\uFF0C\u5E76\u7ED9\u51FA\u5224\u5B9A\u7ED3\u8BBA\u3002

\u4E1A\u52A1\u7EBF\uFF1A${bizline.name}\uFF08${bizline.domain || "\u672A\u5206\u7EC4"}\uFF0C\u7248\u672C v${version}\uFF09
\u6B65\u9AA4\uFF1A${step.title}
\u76EE\u6807\uFF1A${step.goal || "\uFF08\u672A\u586B\u5199\uFF09"}
\u6267\u884C\u901A\u9053\u8981\u6C42\uFF1A${step.exec?.kind === "terminal" ? "\u7EC8\u7AEF\u811A\u672C" : "\u7531\u4F60\u4F7F\u7528\u53EF\u7528\u5DE5\u5177\u6309\u76EE\u6807\u4E0E\u9A8C\u6536\u6807\u51C6\u5B8C\u6210"}
\u64CD\u4F5C\u8BF4\u660E\uFF1A${step.description || "\uFF08\u65E0\uFF09"}
\u9A8C\u6536\u6807\u51C6\uFF1A${step.expected || "\uFF08\u65E0\u660E\u786E\u9A8C\u6536\u6807\u51C6\uFF0C\u8BF7\u4EE5\u76EE\u6807\u662F\u5426\u8FBE\u6210\u5224\u65AD\uFF09"}
${step.menu_name || step.entry_name || step.button_name ? `\u5165\u53E3\u7EBF\u7D22\uFF1A\u83DC\u5355=${step.menu_name || "-"} \u5165\u53E3=${step.entry_name || "-"} \u6309\u94AE=${step.button_name || "-"}
` : ""}${step.exec?.command ? `\u53C2\u8003\u547D\u4EE4\uFF1A${step.exec.command}
` : ""}\u5DE5\u4F5C\u76EE\u5F55\uFF1A${workspaceDir}
${contextBlock ? `${contextBlock}
` : ""}
\u6267\u884C\u7B56\u7565\uFF08\u5FC5\u987B\u9075\u5FAA\uFF09\uFF1A
- \u4F18\u5148\u590D\u7528\u73B0\u6709\u80FD\u529B\uFF1A\u5F00\u59CB\u64CD\u4F5C\u524D\u5148\u68C0\u67E5\u4ED3\u5E93\u4E2D\u5DF2\u6709\u7684\u6D4B\u8BD5/\u767B\u5F55\u6846\u67B6\u4E0E\u7528\u4F8B\uFF08\u5982 tests/framework\u3001playwright \u914D\u7F6E\u3001auto-login\u3001\u5DF2\u4FDD\u5B58\u7684 storageState \u7B49\uFF09\uFF1B\u4F18\u5148\u590D\u7528\u5176\u767B\u5F55\u65B9\u5F0F\u3001\u767B\u5F55\u6001\u3001\u6D4F\u89C8\u5668\u8F85\u52A9\u4E0E\u9875\u9762\u9009\u62E9\u5668\uFF0C\u4E0D\u8981\u7528\u684C\u9762\u622A\u56FE/OCR \u91CD\u65B0\u63A2\u7D22\u767B\u5F55\uFF0C\u4E0D\u8981\u91CD\u590D\u9020\u8F6E\u5B50\u3002\u767B\u5F55\u4F18\u5148\u6309\u9879\u76EE\u5DF2\u6709 seed/auto-login \u811A\u672C\u6240\u9700\u7684\u73AF\u5883\u53D8\u91CF\u914D\u7F6E\uFF08\u5982 TEST_BASE_URL\u3001TEST_API_BASE\uFF09\u590D\u7528\u3002\u9875\u9762\u64CD\u4F5C\u4E0E\u65AD\u8A00\u4F18\u5148\u4F7F\u7528 Playwright/DOM \u64CD\u4F5C\u4E0E\u63A5\u53E3\u56DE\u8BFB\uFF1BCUA \u684C\u9762\u7A97\u53E3\u3001\u8F85\u52A9\u529F\u80FD\u6811\u3001\u622A\u56FE\u4EC5\u4F5C\u4E3A\u515C\u5E95\u3002
- \u7981\u6B62\u6EE5\u7528 CUA\uFF1A\u7981\u6B62\u904D\u5386 cua.listApps() \u540E\u5BF9\u6BCF\u4E2A\u5E94\u7528\u8C03\u7528 cua.getApp()\uFF1B\u53EA\u5141\u8BB8\u5BF9\u660E\u786E\u7684\u76EE\u6807\u5E94\u7528\uFF08\u5982\u6D4B\u8BD5\u6D4F\u89C8\u5668\uFF09\u8C03\u7528\u4E00\u6B21 getApp\u3002
- \u7981\u6B62\u81EA\u5EFA\u9A8C\u8BC1\u7801\u67E5\u770B\u7A97\u53E3\uFF1A\u4E0D\u8981\u4E3A\u4E86\u67E5\u770B\u9A8C\u8BC1\u7801\u6216\u56FE\u7247\u65B0\u542F\u52A8\u5E26\u72EC\u7ACB --user-data-dir \u7684\u6D4F\u89C8\u5668\u7A97\u53E3\uFF1B\u9A8C\u8BC1\u7801\u4F18\u5148\u8D70\u9879\u76EE\u73B0\u6709\u7684 auto-login/captcha \u63E1\u624B\u6D41\u7A0B\uFF0C\u6216\u5BF9\u5DF2\u6388\u6743\u7684\u76EE\u6807\u6D4F\u89C8\u5668\u7A97\u53E3\u4F7F\u7528 CUA \u622A\u56FE\u4EA4\u7ED9\u6A21\u578B\u67E5\u770B\uFF1B\u4E0D\u8981\u5728 cua_run_code \u4E2D\u76F4\u63A5 inspect Playwright \u622A\u56FE Buffer\uFF0C\u4E0D\u8981\u5728\u672C\u5730\u5B89\u88C5 OCR \u5E93\uFF0C\u4E5F\u4E0D\u8981\u5C1D\u8BD5\u5B57\u7B26\u5206\u5272\u6216 ASCII \u56FE\u50CF\u8BC6\u522B\u3002
- \u4E8B\u4EF6\u9A71\u52A8\u7B49\u5F85\uFF1A\u7981\u6B62\u4F7F\u7528\u56FA\u5B9A\u7B49\u5F85\uFF08waitForTimeout\u3001setTimeout\u3001sleep \u7B49\uFF09\uFF1B\u5FC5\u987B\u4F7F\u7528 waitForResponse\u3001waitForSelector\u3001waitForURL\u3001expect.poll \u7B49\u6761\u4EF6\u7B49\u5F85\u3002
- \u77ED\u8D85\u65F6\u63A2\u6D4B\uFF1A\u64CD\u4F5C\u5143\u7D20\u524D\u5148\u901A\u8FC7 DOM/\u63A5\u53E3/\u6E90\u7801\u786E\u8BA4\u9009\u62E9\u5668\uFF1B\u63A2\u6D4B\u6027\u7B49\u5F85\u4E0E\u70B9\u51FB\u663E\u5F0F\u8BBE\u7F6E\u8F83\u77ED\u8D85\u65F6\uFF08\u5982 3000~5000ms\uFF09\uFF0C\u5931\u8D25\u5FEB\u901F\u56DE\u9000\u5B9A\u4F4D\uFF0C\u4E0D\u8981\u4F7F\u7528\u9ED8\u8BA4 30 \u79D2\u8D85\u65F6\u7A7A\u7B49\u3002
- \u51CF\u5C11\u622A\u56FE\u4E0E\u4E0A\u4E0B\u6587\u566A\u58F0\uFF1A\u9ED8\u8BA4\u4E0D\u622A\u56FE\uFF0C\u4EC5\u5728\u89C6\u89C9\u3001\u5F39\u7A97\u6216\u5E03\u5C40\u7B49\u65E0\u6CD5\u901A\u8FC7 DOM/\u63A5\u53E3\u786E\u8BA4\u65F6\u5C11\u91CF\u622A\u56FE\uFF0C\u907F\u514D\u91CD\u590D\u6574\u5C4F\u622A\u56FE\uFF1B\u4E0D\u8981\u6574\u9875\u8F93\u51FA AX \u6811\u6216\u5927\u6BB5\u65E0\u5173 DOM/\u6587\u672C\uFF0C\u53EA\u8F93\u51FA\u4E0E\u9A8C\u8BC1\u76F8\u5173\u7684\u5B57\u6BB5\u3002
- \u52A8\u4F5C\u811A\u672C\u4F18\u5148\uFF1A\u6D4F\u89C8\u5668\u6B65\u9AA4\u4F18\u5148\u8C03\u7528 touchstone_run_actions \u63D0\u4EA4\u56FA\u5B9A\u52A8\u4F5C\u6E05\u5355\uFF08goto/click/fill/press/select/wait_for/expect_text/expect_api/expect_url \u7B49\uFF0C\u652F\u6301 {{STEP_SUFFIX}} \u53D8\u91CF\uFF09\uFF0C\u7531\u63D2\u4EF6\u6267\u884C\u5668\u7EDF\u4E00\u6267\u884C\uFF0C\u901A\u8FC7\u540E\u4F1A\u81EA\u52A8\u6309\u4E1A\u52A1\u7EBF/\u7248\u672C/\u6B65\u9AA4\u7F13\u5B58\u5E76\u5728\u4E0B\u6B21\u8FD0\u884C\u56DE\u653E\uFF1B\u53EA\u6709 DSL \u65E0\u6CD5\u8868\u8FBE\u7684\u7279\u6B8A\u4EA4\u4E92\u624D\u4F7F\u7528 cua_run_code\u3002\u8C03\u7528\u524D\u5148\u53EA\u8BFB\u786E\u8BA4\u9875\u9762\u5730\u5740\u3001\u9009\u62E9\u5668\u548C\u63A5\u53E3\uFF0C\u5C3D\u91CF\u4E00\u6B21\u811A\u672C\u5B8C\u6210\u4E3B\u6D41\u7A0B\uFF1B\u5931\u8D25\u65F6\u6839\u636E\u8FD4\u56DE\u7684\u5931\u8D25\u52A8\u4F5C\u4E0E\u8BC1\u636E\u4FEE\u6B63\u540E\u91CD\u8BD5\u3002
- \u5408\u5E76\u64CD\u4F5C\u4E0E\u5F80\u8FD4\uFF1A\u5C3D\u91CF\u5728\u4E00\u6B21\u5DE5\u5177\u8C03\u7528\u5185\u5B8C\u6210\u201C\u64CD\u4F5C \u2192 \u6761\u4EF6\u7B49\u5F85 \u2192 \u56DE\u8BFB\u6821\u9A8C \u2192 \u8BB0\u5F55\u8BC1\u636E\u201D\uFF0C\u4F46\u5355\u6B21\u8C03\u7528\u63A7\u5236\u5728 2~4 \u4E2A\u76F8\u90BB\u52A8\u4F5C\u6216\u4E00\u4E2A\u5C0F\u6D41\u7A0B\uFF0C\u907F\u514D\u4E00\u6B21\u6027\u751F\u6210\u51E0\u767E\u884C\u5927\u811A\u672C\u5BFC\u81F4\u957F\u65F6\u95F4\u751F\u6210\u4E0E\u8C03\u8BD5\uFF1B\u5199\u63A5\u53E3\u8D85\u65F6\u6216\u5F02\u5E38\u540E\u5148\u56DE\u8BFB\u786E\u8BA4\u662F\u5426\u5DF2\u843D\u5E93\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u91CD\u8BD5\uFF0C\u907F\u514D\u91CD\u590D\u521B\u5EFA\u6D4B\u8BD5\u6570\u636E\uFF1B\u540C\u4E00\u8FD0\u884C\u5185\u590D\u7528\u5DF2\u5EFA\u7ACB\u7684\u767B\u5F55\u6001\u4E0E\u6D4F\u89C8\u5668\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u8981\u6BCF\u6B65\u91CD\u65B0\u767B\u5F55\u3002

\u8981\u6C42\uFF1A
1. \u53EA\u80FD\u901A\u8FC7\u771F\u5B9E\u64CD\u4F5C\u4E0E\u89C2\u5BDF\u5224\u65AD\u7ED3\u679C\uFF0C\u4E0D\u8981\u731C\u6D4B\uFF0C\u4E0D\u8981\u4FEE\u6539 ${".dsh-touchstone"} \u76EE\u5F55\u4E0B\u7684\u4E1A\u52A1\u7EBF\u6570\u636E\u3002
2. \u4E0D\u8981\u5F31\u5316\u9A8C\u6536\u6807\u51C6\uFF1B\u5982\u679C\u56E0\u73AF\u5883\u6216\u4EA7\u54C1\u7F3A\u9677\u786E\u5B9E\u65E0\u6CD5\u901A\u8FC7\uFF0C\u5E94\u5224\u5B9A\u5931\u8D25\u5E76\u8BF4\u660E\u539F\u56E0\u3002
3. \u6700\u7EC8\u53EA\u8F93\u51FA\u4E00\u4E2A JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u9644\u52A0\u5176\u4ED6\u6587\u5B57\uFF0C\u683C\u5F0F\u5982\u4E0B\uFF1A
{"passed": true \u6216 false, "summary": "\u4E00\u53E5\u8BDD\u7ED3\u8BBA", "details": "\u5173\u952E\u8BC1\u636E\u6216\u5931\u8D25\u539F\u56E0"}
`;
}
function buildHealPrompt({ bizline, version, failedStep, stepResult, workspaceDir, environment = null }) {
  return `\u4EFB\u52A1\u7C7B\u578B\uFF1Aself_heal
\u4F60\u662F\u8BD5\u91D1\u77F3\uFF08Touchstone\uFF09\u7684\u5931\u8D25\u5206\u6790\u52A9\u624B\u3002\u67D0\u6761\u4E1A\u52A1\u7EBF\u7684\u6B65\u9AA4\u5728\u6D4B\u8BD5\u8FD0\u884C\u4E2D\u5931\u8D25\uFF0C\u8BF7\u5224\u65AD\u539F\u56E0\uFF0C\u5E76\u4EC5\u5728\u88AB\u6D4B\u7CFB\u7EDF\u884C\u4E3A\u6B63\u5E38\u3001\u5931\u8D25\u5C5E\u4E8E\u6B65\u9AA4\u5B9A\u4E49\u8FC7\u65F6\u6216\u4E0D\u51C6\u786E\u65F6\u7ED9\u51FA\u6700\u5C0F\u4FEE\u6539\u5EFA\u8BAE\u3002

\u4E1A\u52A1\u7EBF\uFF1A${bizline.name}\uFF08${bizline.domain || "\u672A\u5206\u7EC4"}\uFF09\uFF0C\u5F53\u524D\u751F\u6548\u7248\u672C v${version}
\u5931\u8D25\u6B65\u9AA4 ID\uFF1A${failedStep.id}
\u5931\u8D25\u6B65\u9AA4\u5B9A\u4E49\uFF08JSON\uFF09\uFF1A
${JSON.stringify(failedStep, null, 2)}

\u5B8C\u6574\u6B65\u9AA4\u5217\u8868\uFF08JSON\uFF09\uFF1A
${JSON.stringify(version.steps, null, 2)}

\u6267\u884C\u7ED3\u679C\uFF1A
- \u72B6\u6001\uFF1A${stepResult.status}
- \u9000\u51FA\u7801\uFF1A${stepResult.exitCode ?? "\u65E0"}
- \u8F93\u51FA/\u9519\u8BEF\u6458\u8981\uFF1A
${String(stepResult.output ?? stepResult.error ?? "").slice(0, 4e3)}

\u5DE5\u4F5C\u76EE\u5F55\uFF1A${workspaceDir}
${environment ? `\u88AB\u6D4B\u73AF\u5883\uFF1A${environment.name || ""}\uFF08${environment.baseUrl || ""}\uFF09
` : ""}
\u5224\u5B9A\u89C4\u5219\uFF1A
- \u82E5\u88AB\u6D4B\u7CFB\u7EDF\u884C\u4E3A\u7B26\u5408\u9700\u6C42\uFF0C\u53EA\u662F\u6B65\u9AA4\u63CF\u8FF0/\u64CD\u4F5C\u65B9\u5F0F/\u9A8C\u6536\u6807\u51C6\u8FC7\u65F6\u6216\u4E0D\u591F\u51C6\u786E \u2192 verdict = "step_outdated"\uFF0C\u5728 changes \u4E2D\u7ED9\u51FA\u6700\u5C0F\u5B57\u6BB5\u4FEE\u6539\uFF08\u53EF\u4FEE\u6539 title/goal/description/expected/exec\uFF0C\u4E0D\u8981\u4FEE\u6539\u65E0\u5173\u6B65\u9AA4\uFF0C\u4E0D\u8981\u6E05\u7A7A\u6216\u5F31\u5316 expected\uFF09\u3002
- \u82E5\u88AB\u6D4B\u7CFB\u7EDF\u786E\u5B9E\u5B58\u5728\u7F3A\u9677 \u2192 verdict = "product_bug"\uFF0C\u4E0D\u8981\u7ED9\u51FA steps \u4FEE\u6539\u3002
- \u82E5\u73AF\u5883/\u7F51\u7EDC/\u914D\u7F6E\u95EE\u9898 \u2192 verdict = "environment_issue"\u3002
- \u65E0\u6CD5\u5224\u65AD \u2192 verdict = "unknown"\u3002

\u6700\u7EC8\u53EA\u8F93\u51FA\u4E00\u4E2A JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u9644\u52A0\u5176\u4ED6\u6587\u5B57\uFF1A
{"verdict":"step_outdated|product_bug|environment_issue|unknown","summary":"\u4E00\u53E5\u8BDD\u7ED3\u8BBA","rationale":"\u5224\u65AD\u4F9D\u636E","stepId":"${failedStep.id}","changes":{"title":"\u53EF\u9009\u7684\u6807\u9898","goal":"\u53EF\u9009\u7684\u76EE\u6807","description":"\u53EF\u9009\u7684\u64CD\u4F5C\u8BF4\u660E","expected":"\u53EF\u9009\u7684\u9A8C\u6536\u6807\u51C6","exec":{"kind":"session|terminal","command":"\u4EC5 terminal \u65F6\u53EF\u586B"}},"weakensAssertion":false}
`;
}
function buildGitImpactPrompt({ commits, diffStat, bizlines, workspaceDir, menuMap = "" }) {
  const lineSummary = bizlines.map((meta) => {
    const steps = (meta.steps ?? []).slice(0, 12).map((s) => `${s.title}(${[s.menu_name, s.entry_name, s.button_name, s.page_path].filter(Boolean).join("/")})`).join("\uFF1B");
    return `- ${meta.id} | ${meta.name} | \u57DF\uFF1A${meta.domain || "\u672A\u5206\u7EC4"} | \u6B65\u9AA4\uFF1A${steps || "\u65E0"}`;
  }).join("\n");
  return `\u4EFB\u52A1\u7C7B\u578B\uFF1Agit_impact
\u4F60\u662F\u8BD5\u91D1\u77F3\uFF08Touchstone\uFF09\u7684\u4EE3\u7801\u53D8\u66F4\u5F71\u54CD\u5206\u6790\u52A9\u624B\u3002\u4ED3\u5E93\u81EA\u4E0A\u6B21\u540C\u6B65\u70B9\u4E4B\u540E\u51FA\u73B0\u4E86\u65B0\u7684\u63D0\u4EA4\uFF0C\u8BF7\u5224\u65AD\u54EA\u4E9B\u4E1A\u52A1\u7EBF\u53EF\u80FD\u53D7\u5F71\u54CD\uFF0C\u5E76\u7ED9\u51FA\u53D7\u5F71\u54CD\u539F\u56E0\u548C\u4E1A\u52A1\u7EBF\u7248\u672C\u8C03\u6574\u5EFA\u8BAE\u3002

\u5DE5\u4F5C\u76EE\u5F55\uFF1A${workspaceDir}

\u65B0\u63D0\u4EA4\uFF08oneline\uFF09\uFF1A
${commits || "\uFF08\u65E0\u63D0\u4EA4\u5217\u8868\uFF09"}

\u53D8\u66F4\u7EDF\u8BA1\uFF08diff --stat\uFF09\uFF1A
${diffStat || "\uFF08\u65E0\u7EDF\u8BA1\uFF09"}

\u73B0\u6709\u4E1A\u52A1\u7EBF\uFF1A
${lineSummary || "\uFF08\u6682\u65E0\u4E1A\u52A1\u7EBF\uFF09"}
${menuMap ? `
\u9879\u76EE\u83DC\u5355/\u8DEF\u7531\u6620\u5C04\uFF08\u83DC\u5355\u94FE => routePath [component]\uFF09\uFF1A
${menuMap}
` : ""}
\u8981\u6C42\uFF1A
1. \u4F9D\u636E\u63D0\u4EA4\u4FE1\u606F\u4E0E\u6539\u52A8\u6587\u4EF6\u8DEF\u5F84\uFF0C\u5224\u65AD\u4E0E\u54EA\u4E9B\u4E1A\u52A1\u7EBF\u7684\u83DC\u5355/\u5165\u53E3/\u529F\u80FD\u76F8\u5173\u3002
2. affected \u6570\u7EC4\u4E2D\u53EA\u80FD\u4F7F\u7528\u4E0A\u9762\u5217\u51FA\u7684 bizlineId\uFF1B\u6CA1\u6709\u628A\u63E1\u65F6\u4E0D\u8981\u786C\u51D1\uFF0C\u53EF\u4E3A\u7A7A\u6570\u7EC4\u3002
3. \u5982\u679C\u80FD\u591F\u660E\u786E\u63A8\u65AD\u6B65\u9AA4\u9700\u8981\u8C03\u6574\uFF0C\u53EF\u5728\u8BE5\u4E1A\u52A1\u7EBF\u6761\u76EE\u7684 updatedSteps \u4E2D\u8FD4\u56DE\u5B8C\u6574\u7684\u65B0\u6B65\u9AA4\u6570\u7EC4\uFF08\u5FC5\u987B\u4FDD\u7559\u5DF2\u6709\u6B65\u9AA4\u7684 id\uFF0C\u672A\u63D0\u53CA\u7684\u6B65\u9AA4\u539F\u6837\u4FDD\u7559\uFF09\uFF1B\u5982\u679C\u4E0D\u786E\u5B9A\uFF0CupdatedSteps \u8BBE\u4E3A null\uFF0C\u53EA\u505A\u53D7\u5F71\u54CD\u6807\u8BB0\u3002
4. \u6700\u7EC8\u53EA\u8F93\u51FA\u4E00\u4E2A JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u9644\u52A0\u5176\u4ED6\u6587\u5B57\uFF1A
{"summary":"\u603B\u4F53\u5F71\u54CD\u6458\u8981","affected":[{"bizlineId":"bl_xxx","reason":"\u53D7\u5F71\u54CD\u539F\u56E0","updatedSteps":null}]}
`;
}
function buildRewritePrompt({ bizline, version, steps, instruction = "", workspaceDir }) {
  return `\u4EFB\u52A1\u7C7B\u578B\uFF1Astep_rewrite
\u4F60\u662F\u8BD5\u91D1\u77F3\uFF08Touchstone\uFF09\u7684\u4E1A\u52A1\u7EBF\u6B65\u9AA4\u6539\u5199\u52A9\u624B\u3002\u8BF7\u6309\u4E1A\u52A1\u76EE\u6807\u4E0E\u9A8C\u6536\u8BED\u4E49\u6539\u5199\u4E0B\u9762\u8FD9\u6761\u4E1A\u52A1\u7EBF\u7684\u6B65\u9AA4\uFF0C\u4FDD\u6301\u4E1A\u52A1\u8BED\u8A00\uFF0C\u4FEE\u6B63\u8FC7\u65F6\u3001\u542B\u7CCA\u6216\u4E0D\u4E00\u81F4\u7684\u5165\u53E3/\u64CD\u4F5C/\u9A8C\u6536\u63CF\u8FF0\u3002

\u4E1A\u52A1\u7EBF\uFF1A${bizline.name}\uFF08${bizline.domain || "\u672A\u5206\u7EC4"}\uFF0C\u7F16\u53F7 ${bizline.code || "-"}\uFF09
\u8D70\u901A\u5224\u636E\uFF1A${bizline.criteria || "\uFF08\u672A\u586B\u5199\uFF09"}
\u524D\u7F6E\u4F9D\u8D56\uFF1A${bizline.dependencies || "\uFF08\u65E0\uFF09"}
\u6E05\u7406\u7EA6\u5B9A\uFF1A${bizline.cleanup || "\uFF08\u65E0\uFF09"}
\u5F53\u524D\u7248\u672C\uFF1Av${version.version}
\u5DE5\u4F5C\u76EE\u5F55\uFF1A${workspaceDir}
${instruction ? `\u989D\u5916\u6539\u5199\u8981\u6C42\uFF1A${instruction}
` : ""}
\u5F85\u6539\u5199\u6B65\u9AA4\uFF08JSON\uFF09\uFF1A
${JSON.stringify(steps, null, 2)}

\u89C4\u5219\uFF1A
1. \u4FDD\u7559\u5DF2\u6709\u6B65\u9AA4\u7684 id \u548C\u987A\u5E8F\uFF1B\u4E0D\u8981\u51ED\u7A7A\u589E\u5220\u6B65\u9AA4\uFF08\u9664\u975E\u7528\u6237\u989D\u5916\u8981\u6C42\u660E\u786E\u8981\u6C42\uFF09\u3002
2. \u4FDD\u7559 stage\u3001data_meta\u3001exec \u901A\u9053\u4E0E material_ids/page_path \u7ED1\u5B9A\uFF1B\u4E0D\u8981\u6E05\u7A7A\u6216\u5F31\u5316 expected\u3002
3. \u53EA\u8F93\u51FA\u4E00\u4E2A JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u9644\u52A0\u5176\u4ED6\u6587\u5B57\uFF1A
{"summary":"\u4E00\u53E5\u8BDD\u8BF4\u660E\u6539\u5199\u4E86\u4EC0\u4E48","steps":[{"id":"\u4FDD\u7559\u539F id","title":"...","goal":"...","menu_name":"...","entry_name":"...","button_name":"...","description":"...","expected":"...","stage":"test","page_path":"...","material_ids":[],"data_meta":{},"exec":{"kind":"session"}}]}
`;
}
function buildMenuLoginPrompt({ env, account, apiPath, workspaceDir }) {
  return `\u4EFB\u52A1\u7C7B\u578B\uFF1Amenu_sync_login
\u4F60\u662F\u8BD5\u91D1\u77F3\uFF08Touchstone\uFF09\u7684\u767B\u5F55\u52A9\u624B\u3002\u8BF7\u4F7F\u7528\u4F60\u53EF\u7528\u7684\u6D4F\u89C8\u5668/\u7535\u8111\u64CD\u4F5C\u5DE5\u5177\uFF08CUA \u7B49\uFF09\u6253\u5F00\u88AB\u6D4B\u7CFB\u7EDF\u5E76\u5B8C\u6210\u767B\u5F55\uFF0C\u7136\u540E\u83B7\u53D6\u8BBF\u95EE\u83DC\u5355\u63A5\u53E3\u6240\u9700\u7684\u8BA4\u8BC1\u4FE1\u606F\u3002

\u88AB\u6D4B\u7AD9\u70B9\uFF1A${env.baseUrl}
\u73AF\u5883\u8BF4\u660E\uFF1A${env.description || "\uFF08\u65E0\uFF09"}
\u6D4B\u8BD5\u8D26\u53F7\uFF1A\u89D2\u8272=${account.roleLabel || "\u672A\u6807\u6CE8"}\uFF1B\u7528\u6237\u540D=${account.username}\uFF1B\u5BC6\u7801=${account.password}
\u83DC\u5355\u63A5\u53E3\u8DEF\u5F84\uFF1A${apiPath}
\u5DE5\u4F5C\u76EE\u5F55\uFF1A${workspaceDir}

\u6B65\u9AA4\u8981\u6C42\uFF1A
1. \u6253\u5F00\u88AB\u6D4B\u7AD9\u70B9\u5E76\u8FDB\u5165\u767B\u5F55\u9875\uFF08\u5982\u9700\u9884\u7F6E\u767B\u5F55\u6A21\u5F0F\u6216 localStorage\uFF0C\u6309\u7AD9\u70B9\u5B9E\u9645\u884C\u4E3A\u5904\u7406\uFF09\u3002
2. \u7528\u4E0A\u9762\u7684\u8D26\u53F7\u767B\u5F55\uFF1B\u9A8C\u8BC1\u7801\u5982\u4E3A\u7B97\u672F\u56FE\u7247\uFF0C\u6309\u9875\u9762\u9898\u76EE\u8BA1\u7B97\u7ED3\u679C\u586B\u5165\uFF1B\u51ED\u636E\u9519\u8BEF\u7ACB\u5373\u505C\u6B62\u3002
3. \u767B\u5F55\u6210\u529F\u540E\u83B7\u53D6 token\uFF1A\u4F18\u5148\u4ECE\u6D4F\u89C8\u5668 Cookie\uFF08\u5982 Admin-Token\uFF09\u6216 localStorage \u4E2D\u5305\u542B token \u7684\u952E\u8BFB\u53D6\uFF0C\u5E76\u4E00\u5E76\u6536\u96C6 Cookie\u3002
4. \u4F18\u5148\u590D\u7528\u9879\u76EE\u5DF2\u6709 auto-login/storageState \u4E0E\u6D4F\u89C8\u5668\u8F85\u52A9\uFF1B\u7981\u6B62\u904D\u5386 cua.listApps() \u540E\u5BF9\u6BCF\u4E2A\u5E94\u7528\u8C03\u7528 cua.getApp()\uFF1B\u7981\u6B62\u56FA\u5B9A\u7B49\u5F85\uFF08waitForTimeout\u3001setTimeout\u3001sleep \u7B49\uFF09\uFF1B\u9A8C\u8BC1\u7801\u8D70\u9879\u76EE\u73B0\u6709 auto-login/captcha \u6D41\u7A0B\u6216\u5BF9\u5DF2\u6388\u6743\u76EE\u6807\u6D4F\u89C8\u5668\u7A97\u53E3\u622A\u56FE\uFF0C\u7981\u6B62\u65B0\u5EFA\u9A8C\u8BC1\u7801\u67E5\u770B\u7A97\u53E3\u6216\u5B89\u88C5 OCR \u5E93\u3002
5. \u6700\u7EC8\u53EA\u8F93\u51FA\u4E00\u4E2A JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u9644\u52A0\u5176\u4ED6\u6587\u5B57\uFF1A
{"token":"\u8BA4\u8BC1 token\uFF0C\u53EF\u4E3A\u7A7A","cookieHeader":"\u53EF\u76F4\u63A5\u7528\u4E8E HTTP \u8BF7\u6C42\u7684 Cookie \u5934\uFF0C\u5982 name=value; other=value","note":"\u53EF\u9009\u8BF4\u660E"}
`;
}
function buildMenuMatchPrompt({ catalog, steps }) {
  const lines = [
    "\u4EFB\u52A1\u7C7B\u578B\uFF1Amenu_match",
    "\u4F60\u662F\u6D4B\u8BD5\u5E73\u53F0\u7684\u9879\u76EE\u9875\u9762\u5339\u914D\u52A9\u624B\u3002\u6839\u636E\u88AB\u6D4B\u7CFB\u7EDF\u7684\u83DC\u5355\u76EE\u5F55\uFF0C\u4E3A\u4E1A\u52A1\u7EBF\u6D4B\u8BD5\u6B65\u9AA4\u6311\u51FA\u5B83\u5B9E\u9645\u64CD\u4F5C\u7684\u9875\u9762\u3002",
    "\u89C4\u5219\uFF1A1) \u53EA\u80FD\u4ECE\u7ED9\u5B9A\u83DC\u5355\u76EE\u5F55\u91CC\u9009\u62E9 route_path\uFF0C\u7EDD\u4E0D\u7F16\u9020\uFF1B",
    "2) \u4E0D\u786E\u5B9A\u3001H5/\u79FB\u52A8\u7AEF\u3001\u8DE8\u7CFB\u7EDF\u3001\u53EA\u6709\u64CD\u4F5C\u52A8\u4F5C\u800C\u770B\u4E0D\u51FA\u9875\u9762\u7684\u6B65\u9AA4\u4E0D\u8981\u8F93\u51FA\uFF1B",
    "3) \u6BCF\u4E2A\u6B65\u9AA4\u6700\u591A\u9009\u4E00\u4E2A\u6700\u5339\u914D\u9875\u9762\uFF1B",
    '4) \u53EA\u8F93\u51FA JSON \u6570\u7EC4\uFF0C\u683C\u5F0F [{"stepId":"\u539F\u6837\u8FD4\u56DE\u6B65\u9AA4 id","routePath":"/x/y"}]\uFF1B\u6CA1\u6709\u53EF\u5339\u914D\u7684\u8FD4\u56DE []\u3002',
    "",
    "\u88AB\u6D4B\u7CFB\u7EDF\u83DC\u5355\u76EE\u5F55\uFF08\u83DC\u5355\u5C42\u7EA7 => routePath\uFF09\uFF1A",
    catalog || "\uFF08\u7A7A\uFF09",
    "",
    "\u5F85\u5339\u914D\u6B65\u9AA4\uFF1A"
  ];
  for (const s of steps) {
    lines.push(`- stepId=${s.id}\uFF1B\u4E1A\u52A1\u7EBF=${s.lineCode} ${s.lineName}\uFF1B\u6807\u9898=${s.title}\uFF1B\u83DC\u5355\u540D=${s.menuName}\uFF1B\u5165\u53E3=${s.entryName}\uFF1B\u8BF4\u660E=${s.description}`);
  }
  lines.push("", "\u8BF7\u53EA\u8F93\u51FA JSON \u6570\u7EC4\uFF0C\u6CA1\u6709\u628A\u63E1\u7684\u6B65\u9AA4\u4E0D\u8981\u8F93\u51FA\u3002");
  return lines.join("\n");
}

// src/config-store.js
import { randomUUID as randomUUID3, createHash } from "node:crypto";
import { chmod, mkdir as mkdir2, readFile as readFile2, readdir as readdir2, rm, writeFile as writeFile2 } from "node:fs/promises";
import { join as join2, relative, resolve } from "node:path";
var nowIso = () => (/* @__PURE__ */ new Date()).toISOString();
var newId = (prefix, len = 10) => `${prefix}_${randomUUID3().replaceAll("-", "").slice(0, len)}`;
function configDir(ws) {
  return join2(dataDir(ws), "config");
}
function environmentsFile(ws) {
  return join2(configDir(ws), "environments.json");
}
function accountsFile(ws) {
  return join2(configDir(ws), "accounts.json");
}
function materialsFile(ws) {
  return join2(configDir(ws), "materials.json");
}
function domainsFile(ws) {
  return join2(configDir(ws), "domains.json");
}
function rulesFile(ws) {
  return join2(configDir(ws), "rules.json");
}
function menusFile(ws) {
  return join2(dataDir(ws), "menus.json");
}
function secretsLocalFile(ws) {
  return join2(dataDir(ws), "secrets.local.json");
}
function materialsRoot(ws) {
  return join2(dataDir(ws), "materials");
}
async function readConfigJson(path, fallback) {
  const data = await readJson(path, null);
  if (!data || typeof data !== "object") return fallback;
  if (!Array.isArray(data.items)) data.items = Array.isArray(fallback.items) ? fallback.items : [];
  return data;
}
async function listEnvironments(ws) {
  const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] });
  data.items.sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
  return data.items;
}
function normalizeEnvInput(input, partial = false) {
  const out = {};
  if (!partial || input.name !== void 0) out.name = String(input.name ?? "").trim();
  if (!partial || input.kind !== void 0) {
    const kind = String(input.kind ?? "pc").trim().toLowerCase();
    if (!["pc", "h5"].includes(kind)) throw new StoreError("\u88AB\u6D4B\u5730\u5740\u7C7B\u578B kind \u53EA\u80FD\u4E3A pc \u6216 h5");
    out.kind = kind;
  }
  if (!partial || input.baseUrl !== void 0) {
    const baseUrl = String(input.baseUrl ?? "").trim();
    if (baseUrl && !/^https?:\/\//i.test(baseUrl)) throw new StoreError("\u88AB\u6D4B\u5730\u5740\u5FC5\u987B\u4EE5 http:// \u6216 https:// \u5F00\u5934");
    out.baseUrl = baseUrl;
  }
  if (!partial || input.description !== void 0) out.description = String(input.description ?? "").trim();
  if (!partial || input.isActive !== void 0) out.isActive = input.isActive !== void 0 ? Boolean(input.isActive) : true;
  return out;
}
async function createEnvironment(ws, input) {
  return withLock(`${ws}:config:env`, async () => {
    const item = { id: newId("env"), ...normalizeEnvInput(input), createdAt: nowIso(), updatedAt: nowIso() };
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] });
    data.items.push(item);
    await writeJsonAtomic(environmentsFile(ws), data);
    return item;
  });
}
async function updateEnvironment(ws, id, patch) {
  return withLock(`${ws}:config:env`, async () => {
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] });
    const item = data.items.find((x) => x.id === id);
    if (!item) throw new StoreError(`\u88AB\u6D4B\u5730\u5740\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    Object.assign(item, normalizeEnvInput(patch || {}, true), { updatedAt: nowIso() });
    await writeJsonAtomic(environmentsFile(ws), data);
    return item;
  });
}
async function deleteEnvironment(ws, id) {
  return withLock(`${ws}:config:env`, async () => {
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] });
    const idx = data.items.findIndex((x) => x.id === id);
    if (idx < 0) throw new StoreError(`\u88AB\u6D4B\u5730\u5740\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    data.items.splice(idx, 1);
    await writeJsonAtomic(environmentsFile(ws), data);
    return { deleted: true, id };
  });
}
function selectActiveEnvironment(items) {
  const active = (items || []).filter((e) => e.isActive && String(e.baseUrl || "").trim());
  return active.find((e) => e.kind === "pc") ?? active[0] ?? null;
}
async function readSecrets(ws) {
  const data = await readJson(secretsLocalFile(ws), null);
  if (!data || typeof data !== "object" || typeof data.secrets !== "object") return {};
  return data.secrets;
}
async function writeSecrets(ws, secrets) {
  const path = secretsLocalFile(ws);
  await writeJsonAtomic(path, { version: 1, secrets: secrets || {} });
  try {
    await chmod(path, 384);
  } catch {
  }
}
function passwordRefFor(accountId) {
  return `TOUCHSTONE_ACCOUNT_${String(accountId).toUpperCase().replace(/[^A-Z0-9]/g, "_")}_PASSWORD`;
}
async function listAccounts(ws) {
  const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] });
  const secrets = await readSecrets(ws);
  data.items.sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
  return data.items.map((item) => ({ ...item, hasPassword: Boolean(secrets[item.passwordRef || passwordRefFor(item.id)]) }));
}
async function activeAccountsWithSecrets(ws) {
  const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] });
  const secrets = await readSecrets(ws);
  return data.items.filter((a) => a.isActive !== false).map((a) => ({
    id: a.id,
    roleLabel: a.roleLabel || "",
    username: a.username || "",
    password: secrets[a.passwordRef || passwordRefFor(a.id)] || "",
    note: a.note || "",
    isActive: true
  }));
}
async function createAccount(ws, input) {
  return withLock(`${ws}:config:accounts`, async () => {
    const username = String(input.username ?? "").trim();
    if (!username) throw new StoreError("\u8D26\u53F7\u7528\u6237\u540D\u4E0D\u80FD\u4E3A\u7A7A");
    const id = newId("acc", 8);
    const passwordRef = passwordRefFor(id);
    const item = {
      id,
      roleLabel: String(input.roleLabel ?? "").trim(),
      username,
      passwordRef,
      note: String(input.note ?? "").trim(),
      isActive: input.isActive !== void 0 ? Boolean(input.isActive) : true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    };
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] });
    data.items.push(item);
    await writeJsonAtomic(accountsFile(ws), data);
    const password = String(input.password ?? "");
    if (password) {
      const secrets = await readSecrets(ws);
      secrets[passwordRef] = password;
      await writeSecrets(ws, secrets);
    }
    return { ...item, hasPassword: Boolean(password) };
  });
}
async function updateAccount(ws, id, patch = {}) {
  return withLock(`${ws}:config:accounts`, async () => {
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] });
    const item = data.items.find((x) => x.id === id);
    if (!item) throw new StoreError(`\u6D4B\u8BD5\u8D26\u53F7\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    for (const field of ["roleLabel", "username", "note"]) {
      if (patch[field] !== void 0) item[field] = String(patch[field] ?? "").trim();
    }
    if (!item.username) throw new StoreError("\u8D26\u53F7\u7528\u6237\u540D\u4E0D\u80FD\u4E3A\u7A7A");
    if (patch.isActive !== void 0) item.isActive = Boolean(patch.isActive);
    item.updatedAt = nowIso();
    await writeJsonAtomic(accountsFile(ws), data);
    const passwordRef = item.passwordRef || passwordRefFor(item.id);
    item.passwordRef = passwordRef;
    const secrets = await readSecrets(ws);
    let changed = false;
    if (patch.clearPassword) {
      delete secrets[passwordRef];
      changed = true;
    } else if (typeof patch.password === "string" && patch.password !== "") {
      secrets[passwordRef] = patch.password;
      changed = true;
    }
    if (changed) await writeSecrets(ws, secrets);
    return { ...item, hasPassword: Boolean(secrets[passwordRef]) };
  });
}
async function deleteAccount(ws, id) {
  return withLock(`${ws}:config:accounts`, async () => {
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] });
    const idx = data.items.findIndex((x) => x.id === id);
    if (idx < 0) throw new StoreError(`\u6D4B\u8BD5\u8D26\u53F7\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    const [removed] = data.items.splice(idx, 1);
    await writeJsonAtomic(accountsFile(ws), data);
    const secrets = await readSecrets(ws);
    const ref = removed.passwordRef || passwordRefFor(removed.id);
    if (secrets[ref] !== void 0) {
      delete secrets[ref];
      await writeSecrets(ws, secrets);
    }
    return { deleted: true, id };
  });
}
var MATERIAL_MAX_BYTES = 100 * 1024 * 1024;
function sanitizeFileName(name2) {
  const base = String(name2 || "").replaceAll("\\", "/").split("/").pop() || "";
  const cleaned = base.replace(/[<>:"|?*\x00-\x1f]/g, "_").trim();
  return cleaned.slice(0, 180) || "file.bin";
}
async function listMaterials(ws, options = {}) {
  const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] });
  const keyword = String(options.keyword || "").trim().toLowerCase();
  let items = data.items;
  if (keyword) {
    items = items.filter((m) => [m.name, m.usageDesc, m.fileName, m.uploadFileName].some((v) => String(v || "").toLowerCase().includes(keyword)));
  }
  items = [...items].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  return items;
}
async function createMaterial(ws, input) {
  return withLock(`${ws}:config:materials`, async () => {
    const contentBase64 = String(input.contentBase64 ?? "");
    if (!contentBase64) throw new StoreError("\u7F3A\u5C11\u4E0A\u4F20\u6587\u4EF6\u5185\u5BB9");
    let buffer;
    try {
      buffer = Buffer.from(contentBase64, "base64");
    } catch {
      throw new StoreError("\u6587\u4EF6\u5185\u5BB9\u4E0D\u662F\u5408\u6CD5\u7684 base64");
    }
    if (!buffer.length) throw new StoreError("\u4E0A\u4F20\u6587\u4EF6\u4E3A\u7A7A");
    if (buffer.length > MATERIAL_MAX_BYTES) throw new StoreError("\u4E0A\u4F20\u6587\u4EF6\u8D85\u8FC7 100 MB \u9650\u5236");
    const originalName = sanitizeFileName(input.fileName);
    const id = newId("mat", 10);
    const dir = join2(materialsRoot(ws), id);
    await mkdir2(dir, { recursive: true });
    await writeFile2(join2(dir, originalName), buffer);
    const sha256 = createHash("sha256").update(buffer).digest("hex");
    const item = {
      id,
      legacyId: null,
      name: String(input.name ?? "").trim() || originalName,
      usageDesc: String(input.usageDesc ?? "").trim(),
      fileName: originalName,
      uploadFileName: sanitizeFileName(input.uploadFileName || "") === "file.bin" && !input.uploadFileName ? "" : String(input.uploadFileName ?? "").trim(),
      mime: String(input.mime ?? "").trim() || "application/octet-stream",
      size: buffer.length,
      sha256,
      storedPath: `materials/${id}/${originalName}`,
      source: String(input.source ?? "upload"),
      createdAt: nowIso()
    };
    const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] });
    data.items.push(item);
    await writeJsonAtomic(materialsFile(ws), data);
    return item;
  });
}
function materialLocalPath(ws, material) {
  const rel = String(material?.storedPath || "").replaceAll("\\", "/");
  if (!rel) throw new StoreError("\u7D20\u6750\u7F3A\u5C11\u5B58\u50A8\u8DEF\u5F84");
  const root = resolve(materialsRoot(ws));
  const full = resolve(dataDir(ws), ...rel.split("/"));
  const r = relative(root, full);
  if (r.startsWith("..") || resolve(r) === r) throw new StoreError("\u7D20\u6750\u8DEF\u5F84\u975E\u6CD5");
  return full;
}
async function getMaterial(ws, id) {
  const items = await listMaterials(ws);
  const material = items.find((m) => m.id === id);
  if (!material) throw new StoreError(`\u7D20\u6750\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
  return material;
}
async function readMaterialFile(ws, id) {
  const material = await getMaterial(ws, id);
  const path = materialLocalPath(ws, material);
  try {
    return { material, data: await readFile2(path) };
  } catch (error) {
    if (error?.code === "ENOENT") throw new StoreError("\u7D20\u6750\u6587\u4EF6\u5DF2\u4E22\u5931\uFF08\u4EC5\u672C\u5730\u4FDD\u5B58\uFF0C\u672A\u968F Git \u540C\u6B65\uFF09", "NOT_FOUND");
    throw error;
  }
}
async function materialUsage(ws, materialId) {
  const usage = [];
  const metas = await listBizlines(ws);
  for (const meta of metas) {
    let version;
    try {
      version = await readVersion(ws, meta.id, meta.activeVersion);
    } catch {
      continue;
    }
    for (const step of version.steps || []) {
      if (Array.isArray(step.material_ids) && step.material_ids.includes(materialId)) {
        usage.push({ bizlineId: meta.id, bizlineName: meta.name, stepId: step.id, title: step.title });
      }
    }
  }
  return usage;
}
async function deleteMaterial(ws, id, options = {}) {
  return withLock(`${ws}:config:materials`, async () => {
    const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] });
    const material = data.items.find((m) => m.id === id);
    if (!material) throw new StoreError(`\u7D20\u6750\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    const usage = await materialUsage(ws, id);
    if (usage.length && !options.force) {
      throw new StoreError(`\u7D20\u6750\u4ECD\u88AB ${usage.length} \u4E2A\u6B65\u9AA4\u5F15\u7528\uFF0C\u8BF7\u786E\u8BA4\u5F3A\u5236\u5220\u9664`, "IN_USE", { referencedBy: usage });
    }
    data.items = data.items.filter((m) => m.id !== id);
    await writeJsonAtomic(materialsFile(ws), data);
    try {
      await rm(join2(materialsRoot(ws), id), { recursive: true, force: true });
    } catch {
    }
    return { deleted: true, id, referencedBy: usage };
  });
}
async function listDomains(ws) {
  const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] });
  data.items.sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || String(a.code || "").localeCompare(String(b.code || "")));
  return data.items;
}
async function createDomain(ws, input) {
  return withLock(`${ws}:config:domains`, async () => {
    const name2 = String(input.name ?? "").trim();
    if (!name2) throw new StoreError("\u4E1A\u52A1\u57DF\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] });
    const code = String(input.code ?? "").trim() || String.fromCharCode(65 + data.items.length % 26);
    const maxSort = data.items.reduce((acc, d) => Math.max(acc, Number(d.sortOrder ?? 0)), -1);
    const item = { id: newId("dom", 8), code, name: name2, sortOrder: maxSort + 1, description: String(input.description ?? "").trim() };
    data.items.push(item);
    await writeJsonAtomic(domainsFile(ws), data);
    return item;
  });
}
async function updateDomain(ws, id, patch = {}) {
  return withLock(`${ws}:config:domains`, async () => {
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] });
    const item = data.items.find((d) => d.id === id);
    if (!item) throw new StoreError(`\u4E1A\u52A1\u57DF\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    for (const field of ["code", "name", "description"]) {
      if (patch[field] !== void 0) item[field] = String(patch[field] ?? "").trim();
    }
    if (!item.name) throw new StoreError("\u4E1A\u52A1\u57DF\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
    if (patch.sortOrder !== void 0 && Number.isFinite(Number(patch.sortOrder))) item.sortOrder = Number(patch.sortOrder);
    await writeJsonAtomic(domainsFile(ws), data);
    return item;
  });
}
async function deleteDomain(ws, id) {
  return withLock(`${ws}:config:domains`, async () => {
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] });
    const idx = data.items.findIndex((d) => d.id === id);
    if (idx < 0) throw new StoreError(`\u4E1A\u52A1\u57DF\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    const [removed] = data.items.splice(idx, 1);
    await writeJsonAtomic(domainsFile(ws), data);
    return { deleted: true, id, removed };
  });
}
function normalizeKeywords(value) {
  const raw = Array.isArray(value) ? value : String(value ?? "").split(/[\n,，]/);
  return [...new Set(raw.map((x) => String(x ?? "").trim()).filter(Boolean))];
}
function normalizeTrigger(value) {
  return String(value ?? "").trim() === "keywords" ? "keywords" : "always_on";
}
async function readRulesData(ws) {
  const data = await readJson(rulesFile(ws), null);
  if (!data || typeof data !== "object") return { version: 1, items: [], revisions: [] };
  return { version: 1, items: Array.isArray(data.items) ? data.items : [], revisions: Array.isArray(data.revisions) ? data.revisions : [] };
}
async function listRules(ws, options = {}) {
  return readRulesData(ws);
}
async function createRule(ws, input, actor = "user") {
  return withLock(`${ws}:config:rules`, async () => {
    const title = String(input.title ?? "").trim();
    const content = String(input.content ?? "").trim();
    if (!title || !content) throw new StoreError("\u89C4\u5219\u6807\u9898\u548C\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
    const data = await readRulesData(ws);
    const id = newId("rule", 8);
    const now = nowIso();
    const item = {
      id,
      title,
      content,
      trigger: normalizeTrigger(input.trigger),
      keywords: normalizeKeywords(input.keywords),
      enabled: input.enabled !== void 0 ? Boolean(input.enabled) : true,
      revision: 1,
      createdBy: actor,
      updatedBy: actor,
      createdAt: now,
      updatedAt: now
    };
    data.items.push(item);
    data.revisions.push({ id: newId("rev", 10), ruleId: id, version: 1, title, content, trigger: item.trigger, keywords: item.keywords, action: "create", changedBy: actor, createdAt: now });
    await writeJsonAtomic(rulesFile(ws), data);
    return item;
  });
}
async function updateRule(ws, id, patch = {}, actor = "user") {
  return withLock(`${ws}:config:rules`, async () => {
    const data = await readRulesData(ws);
    const item = data.items.find((r) => r.id === id);
    if (!item) throw new StoreError(`\u89C4\u5219\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    const before = { ...item };
    if (patch.title !== void 0) item.title = String(patch.title ?? "").trim();
    if (patch.content !== void 0) item.content = String(patch.content ?? "").trim();
    if (patch.trigger !== void 0) item.trigger = normalizeTrigger(patch.trigger);
    if (patch.keywords !== void 0) item.keywords = normalizeKeywords(patch.keywords);
    if (patch.enabled !== void 0) item.enabled = Boolean(patch.enabled);
    if (!item.title || !item.content) throw new StoreError("\u89C4\u5219\u6807\u9898\u548C\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
    const now = nowIso();
    const changed = ["title", "content", "trigger", "keywords", "enabled"].some((k) => JSON.stringify(before[k]) !== JSON.stringify(item[k]));
    if (changed) {
      item.revision = Number(item.revision || 1) + 1;
      item.updatedBy = actor;
      item.updatedAt = now;
      data.revisions.push({ id: newId("rev", 10), ruleId: id, version: item.revision, title: item.title, content: item.content, trigger: item.trigger, keywords: item.keywords, action: "update", changedBy: actor, createdAt: now });
    }
    await writeJsonAtomic(rulesFile(ws), data);
    return item;
  });
}
async function deleteRule(ws, id, actor = "user") {
  return withLock(`${ws}:config:rules`, async () => {
    const data = await readRulesData(ws);
    const idx = data.items.findIndex((r) => r.id === id);
    if (idx < 0) throw new StoreError(`\u89C4\u5219\u4E0D\u5B58\u5728\uFF1A${id}`, "NOT_FOUND");
    const [removed] = data.items.splice(idx, 1);
    data.revisions.push({
      id: newId("rev", 10),
      ruleId: id,
      version: Number(removed.revision || 1),
      title: removed.title,
      content: removed.content,
      trigger: removed.trigger,
      keywords: removed.keywords || [],
      action: "delete",
      changedBy: actor,
      createdAt: nowIso()
    });
    await writeJsonAtomic(rulesFile(ws), data);
    return { deleted: true, id };
  });
}
var DEFAULT_MENU_API_PATH = "/prod-api/system/menu/list";
async function readMenus(ws) {
  const data = await readJson(menusFile(ws), null);
  const fallbackSync = {
    status: "idle",
    stage: "",
    message: "",
    startedAt: null,
    syncedAt: null,
    sourceAccount: "",
    menuCount: 0,
    matchedRule: 0,
    matchedAi: 0,
    unmatched: 0,
    totalSteps: 0,
    boundSteps: 0
  };
  if (!data || typeof data !== "object") return { version: 1, apiPath: DEFAULT_MENU_API_PATH, sync: fallbackSync, appliedLog: [], items: [] };
  return {
    version: 1,
    apiPath: String(data.apiPath || DEFAULT_MENU_API_PATH),
    sync: { ...fallbackSync, ...data.sync || {} },
    appliedLog: Array.isArray(data.appliedLog) ? data.appliedLog : [],
    items: Array.isArray(data.items) ? data.items : []
  };
}
async function writeMenus(ws, data) {
  await writeJsonAtomic(menusFile(ws), data);
  return data;
}
async function updateMenusSync(ws, patch) {
  return withLock(`${ws}:config:menus`, async () => {
    const data = await readMenus(ws);
    data.sync = { ...data.sync, ...patch };
    await writeMenus(ws, data);
    return data;
  });
}
function normalizeRoutePath(value) {
  let p = String(value ?? "").trim();
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  if (p.startsWith("#/")) p = p.slice(1);
  else if (p.startsWith("#")) p = p.slice(1);
  if (!p.startsWith("/")) p = `/${p}`;
  p = p.replace(/\/{2,}/g, "/");
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p;
}
async function computeMenuStats(ws, items) {
  const metas = await listBizlines(ws);
  const menuRoutes = new Set((items || []).map((p) => normalizeRoutePath(p.routePath || p.route_path)).filter(Boolean));
  let totalSteps = 0;
  let boundSteps = 0;
  let staleCount = 0;
  const staleSteps = [];
  for (const meta of metas) {
    let version;
    try {
      version = await readVersion(ws, meta.id, meta.activeVersion);
    } catch {
      continue;
    }
    for (const step of version.steps || []) {
      totalSteps += 1;
      const rawPath = String(step.page_path || step.data_meta?.page_path || "").trim();
      if (!rawPath) continue;
      boundSteps += 1;
      if (/^https?:\/\//i.test(rawPath)) continue;
      const route = normalizeRoutePath(rawPath.split("?")[0]);
      if (route && !menuRoutes.has(route)) {
        staleCount += 1;
        if (staleSteps.length < 50) {
          staleSteps.push({
            stepId: step.id,
            title: step.title || "",
            lineCode: meta.code || "",
            lineName: meta.name || "",
            pagePath: rawPath,
            bizlineId: meta.id
          });
        }
      }
    }
  }
  return { totalSteps, boundSteps, unboundSteps: totalSteps - boundSteps, staleCount, staleSteps };
}
async function listMenus(ws, options = {}) {
  const data = await readMenus(ws);
  const keyword = String(options.keyword || "").trim().toLowerCase();
  let items = data.items;
  if (keyword) {
    items = items.filter((m) => [m.name, m.menuChain, m.routePath, m.component].some((v) => String(v || "").toLowerCase().includes(keyword)));
  }
  const page = Math.max(1, Number(options.page ?? 1) || 1);
  const pageSize = Math.min(200, Math.max(1, Number(options.pageSize ?? 50) || 50));
  const total = items.length;
  const paged = items.slice((page - 1) * pageSize, page * pageSize);
  const summary = await computeMenuStats(ws, data.items);
  return { apiPath: data.apiPath, sync: data.sync, appliedLog: data.appliedLog || [], items: paged, total, page, pageSize, summary };
}
function buildPageUrl(baseUrl, pagePath) {
  const p = String(pagePath ?? "").trim();
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  const base = String(baseUrl ?? "").trim().replace(/\/+$/, "");
  if (!base) return p;
  if (p.startsWith("#/")) return `${base}/${p}`;
  if (p.startsWith("/#")) return `${base}${p}`;
  if (p.startsWith("/")) {
    if (p.includes("#/")) {
      try {
        const u = new URL(base);
        return `${u.origin}${p}`;
      } catch {
        return `${base}${p}`;
      }
    }
    return `${base}/#${p}`;
  }
  return `${base}/#/${p}`;
}
var UPLOAD_HINT_KEYWORDS = ["\u4E0A\u4F20", "\u5BFC\u5165", "\u9644\u4EF6", "\u7D20\u6750", "\u6837\u4EF6", "\u6837\u5F20", "\u6837\u5305", "\u63A5\u6536\u5355", "\u5C01\u9762\u56FE", "bpmn", ".xlsx", ".csv"];
var MATERIAL_GENERIC_WORDS = ["\u4E0A\u4F20", "\u5BFC\u5165", "\u9644\u4EF6", "\u7D20\u6750", "\u6587\u4EF6", "\u6837\u4EF6", "\u6837\u5F20", "\u6837\u5305", "\u63A5\u6536\u5355", "\u6570\u636E", "\u7535\u5B50", "\u4FE1\u606F", "\u6D4B\u8BD5", "\u7CFB\u7EDF", "\u4E1A\u52A1", "\u7BA1\u7406", "\u5185\u5BB9", "\u683C\u5F0F", "\u793A\u4F8B", "\u6837\u4F8B", "\u4F7F\u7528", "\u7528\u4E8E", "\u8FDB\u884C", "\u652F\u6301", "\u5305\u542B", "\u76F8\u5173", "\u9700\u8981", "\u63D0\u4F9B", "\u4E00\u4E2A", "\u76EE\u5F55", "\u8BB0\u5F55", "\u67E5\u770B", "\u67E5\u8BE2", "\u5220\u9664", "\u65B0\u589E", "\u4FEE\u6539", "\u8BE6\u60C5", "\u6279\u91CF", "\u9875\u9762", "\u63A5\u53E3"];
function stepPromptText(step) {
  return ["title", "goal", "menu_name", "entry_name", "button_name", "description", "expected"].map((k) => String(step?.[k] || "")).join(" ");
}
function stepNeedsMaterialHint(step) {
  const text = stepPromptText(step).toLowerCase();
  return UPLOAD_HINT_KEYWORDS.some((k) => text.includes(k));
}
function cnKeyGrams(text, n = 3) {
  const out = /* @__PURE__ */ new Set();
  for (const seg of String(text || "").match(/[\u4e00-\u9fff]+/g) || []) {
    for (let i = 0; i <= seg.length - n; i++) {
      const tok = seg.slice(i, i + n);
      if (MATERIAL_GENERIC_WORDS.some((g) => tok.includes(g))) continue;
      out.add(tok);
    }
  }
  return out;
}
function asciiWords(text) {
  return new Set((String(text || "").match(/[A-Za-z][A-Za-z0-9]{1,}/g) || []).map((w) => w.toLowerCase()));
}
function materialMatchesStep(step, material) {
  const stepText = stepPromptText(step);
  const matText = `${material?.name || ""} ${material?.usageDesc || ""}`;
  for (const w of asciiWords(stepText)) if (asciiWords(matText).has(w)) return true;
  const matGrams = cnKeyGrams(matText);
  for (const g of cnKeyGrams(stepText)) if (matGrams.has(g)) return true;
  return false;
}
function selectStepMaterials(step, materials) {
  if (!materials?.length) return { items: [], fallback: false };
  const hit = materials.filter((m) => materialMatchesStep(step, m));
  if (hit.length) return { items: hit, fallback: false };
  return { items: materials, fallback: true };
}
function matchedRulesForStep(rules, step) {
  const hay = `${step?.title || ""} ${step?.goal || ""} ${step?.description || ""} ${step?.menu_name || ""} ${step?.entry_name || ""}`;
  return (rules || []).filter((rule) => {
    if (rule.enabled === false) return false;
    if (["always_on", "always", ""].includes(String(rule.trigger || ""))) return true;
    return (rule.keywords || []).some((k) => String(k || "").trim() && hay.includes(String(k).trim()));
  });
}
async function loadRunConfig(ws) {
  const envItems = await listEnvironments(ws);
  const environment = selectActiveEnvironment(envItems);
  const accounts = await activeAccountsWithSecrets(ws);
  const materials = await listMaterials(ws);
  const menus = await readMenus(ws);
  const rulesData = await readRulesData(ws);
  return {
    environment,
    environments: envItems,
    accounts,
    materials,
    menus: menus.items,
    menuSync: menus.sync,
    menuApiPath: menus.apiPath,
    rules: rulesData.items.filter((r) => r.enabled !== false)
  };
}
function buildStepContextBlock({ bizline, step, config, workspaceDir }) {
  const lines = [];
  const env = config?.environment;
  if (env) {
    lines.push("\u3010\u88AB\u6D4B\u73AF\u5883\u3011");
    lines.push(`- \u73AF\u5883\uFF1A${env.name || env.id}`);
    lines.push(`- \u7AD9\u70B9\u5730\u5740\uFF1A${env.baseUrl}`);
  }
  const pagePath = String(step.page_path || step.data_meta?.page_path || "").trim();
  if (pagePath) {
    const pageUrl = buildPageUrl(env?.baseUrl || "", pagePath);
    if (pageUrl) lines.push(`- \u672C\u6B65\u9AA4\u5BF9\u5E94\u9875\u9762\u5730\u5740\uFF1A${pageUrl}\uFF08\u5982\u679C\u5F53\u524D\u4E0D\u5728\u8BE5\u9875\u9762\uFF0C\u53EF\u76F4\u63A5\u6253\u5F00\uFF0C\u65E0\u9700\u9010\u7EA7\u70B9\u83DC\u5355\uFF09`);
  }
  if (bizline) {
    const meta = [];
    if (bizline.code) meta.push(`\u4E1A\u52A1\u7EBF\u7F16\u53F7\uFF1A${bizline.code}`);
    if (bizline.criteria) meta.push(`\u8D70\u901A\u5224\u636E\uFF1A${String(bizline.criteria).slice(0, 600)}`);
    if (bizline.dependencies) meta.push(`\u524D\u7F6E\u4F9D\u8D56\uFF1A${String(bizline.dependencies).slice(0, 300)}`);
    if (bizline.cleanup) meta.push(`\u6E05\u7406\u7EA6\u5B9A\uFF1A${String(bizline.cleanup).slice(0, 400)}`);
    if (meta.length) {
      lines.push("\u3010\u4E1A\u52A1\u7EBF\u7EA6\u675F\u3011");
      for (const m of meta) lines.push(`- ${m}`);
    }
    const prereqs = Array.isArray(bizline.prerequisites) ? bizline.prerequisites : [];
    if (prereqs.length) {
      lines.push("\u3010\u4E1A\u52A1\u7EBF\u524D\u7F6E\u6570\u636E\u3011");
      for (const p of prereqs.slice(0, 20)) {
        const where = p.where_to_add || {};
        const loc = [where.menu_name, where.page_path, where.hint].filter(Boolean).join("\uFF1B");
        lines.push(`- ${p.key}\uFF1A${p.label || ""}${loc ? `\uFF08\u4F4D\u7F6E\u53C2\u8003\uFF1A${loc}\uFF09` : ""}`);
      }
    }
  }
  if (config?.accounts?.length) {
    lines.push("\u3010\u53EF\u7528\u6D4B\u8BD5\u8D26\u53F7\uFF08\u672C\u8F6E\u6D4B\u8BD5\u7528\u9014\u5141\u8BB8\u660E\u6587\uFF09\u3011");
    for (const a of config.accounts) {
      lines.push(`- \u89D2\u8272\uFF1A${a.roleLabel || "\u672A\u6807\u6CE8"}\uFF1B\u7528\u6237\u540D\uFF1A${a.username}\uFF1B\u5BC6\u7801\uFF1A${a.password || "\uFF08\u672A\u8BBE\u7F6E\uFF09"}${a.note ? `\uFF1B\u5907\u6CE8\uFF1A${String(a.note).slice(0, 200)}` : ""}`);
    }
  }
  const materials = config?.materials || [];
  if (materials.length) {
    const boundIds = Array.isArray(step.material_ids) ? step.material_ids : [];
    const bound = materials.filter((m) => boundIds.includes(m.id));
    if (bound.length) {
      lines.push("\u3010\u672C\u6B65\u9AA4\u7ED1\u5B9A\u7684\u4E0A\u4F20\u7D20\u6750\u3011");
      for (const m of bound) {
        const local = workspaceDir ? materialLocalPath(workspaceDir, m) : m.storedPath;
        lines.push(`- id=${m.id}\uFF1B\u540D\u79F0\uFF1A${m.name}\uFF1B\u4E0A\u4F20\u65F6\u6587\u4EF6\u540D\uFF1A${m.uploadFileName || m.fileName}\uFF1B\u672C\u5730\u8DEF\u5F84\uFF1A${local}\uFF1B\u7528\u9014\uFF1A${String(m.usageDesc || "").slice(0, 200)}`);
      }
    } else if (stepNeedsMaterialHint(step)) {
      const chosen = selectStepMaterials(step, materials);
      lines.push(chosen.fallback ? "\u3010\u672C\u6B65\u53EF\u80FD\u7528\u5230\u7684\u7D20\u6750\uFF08\u672A\u7B5B\u5230\u7279\u522B\u8D34\u5408\uFF0C\u5217\u51FA\u7D20\u6750\u5E93\u5168\u90E8\u7D20\u6750\uFF09\u3011" : "\u3010\u672C\u6B65\u53EF\u80FD\u7528\u5230\u7684\u7D20\u6750\uFF08\u6309\u6B65\u9AA4\u5173\u952E\u8BCD\u7B5B\u9009\uFF09\u3011");
      for (const m of chosen.items.slice(0, 20)) {
        const local = workspaceDir ? materialLocalPath(workspaceDir, m) : m.storedPath;
        lines.push(`- id=${m.id}\uFF1B\u540D\u79F0\uFF1A${m.name}\uFF1B\u4E0A\u4F20\u65F6\u6587\u4EF6\u540D\uFF1A${m.uploadFileName || m.fileName}\uFF1B\u672C\u5730\u8DEF\u5F84\uFF1A${local}\uFF1B\u7528\u9014\uFF1A${String(m.usageDesc || "").slice(0, 200)}`);
      }
    }
  }
  const rules = matchedRulesForStep(config?.rules || [], step);
  if (rules.length) {
    lines.push("\u3010\u9879\u76EE\u89C4\u5219\uFF08\u5FC5\u987B\u9075\u5B88\uFF09\u3011");
    for (const r of rules.slice(0, 10)) lines.push(`- ${r.title}\uFF1A${String(r.content || "").slice(0, 1200)}`);
  }
  const stage = String(step.stage || "test");
  if (stage === "prepare") {
    lines.push("\u3010\u9636\u6BB5\uFF1A\u6570\u636E\u51C6\u5907\u3011\u53EA\u521B\u5EFA\u540E\u7EED\u4E3B\u7EBF\u6240\u9700\u6700\u5C0F\u6570\u636E\uFF0C\u4FDD\u7559\u81EA\u5EFA\u6570\u636E\u4E0D\u8981\u6E05\u7406\uFF0C\u540D\u79F0\u5E26 QA_ \u524D\u7F00\u5E76\u5305\u542B\u672C\u6B65\u552F\u4E00\u540E\u7F00\u3002");
  } else if (stage === "check") {
    lines.push("\u3010\u9636\u6BB5\uFF1A\u524D\u7F6E\u68C0\u67E5\u3011\u53EA\u505A\u53EA\u8BFB\u6838\u5BF9\uFF08\u641C\u7D22/\u67E5\u770B/\u8BE6\u60C5\uFF09\uFF0C\u4E25\u7981\u65B0\u589E\u3001\u4FEE\u6539\u3001\u5220\u9664\u6570\u636E\uFF1B\u7F3A\u5931\u524D\u7F6E\u6570\u636E\u65F6\u5224\u5931\u8D25\u5E76\u8BF4\u660E\u7F3A\u5C11\u9879\u3002");
  }
  return lines.join("\n");
}
async function configOverview(ws) {
  const envItems = await listEnvironments(ws);
  const active = selectActiveEnvironment(envItems);
  const accounts = await listAccounts(ws);
  const materials = await listMaterials(ws);
  const menus = await readMenus(ws);
  const stats = await computeMenuStats(ws, menus.items);
  const rules = await readRulesData(ws);
  return {
    environments: { total: envItems.length, active: active ? { id: active.id, name: active.name, baseUrl: active.baseUrl, kind: active.kind } : null },
    accounts: { total: accounts.length, active: accounts.filter((a) => a.isActive !== false).length, withoutPassword: accounts.filter((a) => a.isActive !== false && !a.hasPassword).length },
    materials: { total: materials.length },
    menus: { syncedAt: menus.sync.syncedAt, menuCount: menus.items.length, staleCount: stats.staleCount, status: menus.sync.status },
    rules: { total: rules.items.length, enabled: rules.items.filter((r) => r.enabled !== false).length, revisions: rules.revisions.length }
  };
}
async function checkRunReadiness(ws) {
  const config = await loadRunConfig(ws);
  const issues = [];
  const warnings = [];
  if (!config.environment) issues.push("\u8BF7\u5148\u5728\u300C\u9879\u76EE\u914D\u7F6E \u2192 \u88AB\u6D4B\u5730\u5740\u300D\u4E2D\u914D\u7F6E\u5E76\u542F\u7528\u4E00\u4E2A\u5E26\u5730\u5740\u7684\u73AF\u5883");
  if (!config.accounts.length) warnings.push("\u672A\u914D\u7F6E\u542F\u7528\u7684\u6D4B\u8BD5\u8D26\u53F7\uFF0C\u9700\u8981\u767B\u5F55\u7684\u6B65\u9AA4\u5C06\u65E0\u8D26\u53F7\u53EF\u7528");
  else if (config.accounts.some((a) => !a.password)) warnings.push("\u90E8\u5206\u542F\u7528\u8D26\u53F7\u672A\u8BBE\u7F6E\u5BC6\u7801");
  if (!config.materials.length) warnings.push("\u6D4B\u8BD5\u7D20\u6750\u5E93\u4E3A\u7A7A\uFF0C\u9700\u8981\u4E0A\u4F20\u6587\u4EF6\u7684\u6B65\u9AA4\u5C06\u65E0\u7D20\u6750\u53EF\u7528");
  const menuStats = await computeMenuStats(ws, config.menus);
  if (!config.menus.length) warnings.push("\u5C1A\u672A\u540C\u6B65\u9879\u76EE\u83DC\u5355\uFF0C\u9875\u9762\u5730\u5740\u5339\u914D\u4E0D\u53EF\u7528");
  else if (menuStats.staleCount > 0) warnings.push(`\u6709 ${menuStats.staleCount} \u4E2A\u6B65\u9AA4\u7684\u9875\u9762\u5730\u5740\u4E0D\u5728\u83DC\u5355\u4E2D\uFF08\u53EF\u80FD\u5DF2\u8FC7\u671F\uFF09`);
  return { ok: issues.length === 0, issues, warnings, configSummary: { env: config.environment?.name || null, accounts: config.accounts.length, materials: config.materials.length, menuCount: config.menus.length } };
}

// src/action-executor.js
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { isAbsolute, join as join3, resolve as resolve2 } from "node:path";

// src/action-dsl.js
var ALLOWED_TOOLS = /* @__PURE__ */ new Set([
  "goto",
  "click",
  "fill",
  "press",
  "select",
  "wait",
  "wait_for",
  "expect_text",
  "expect_api",
  "expect_url",
  "screenshot"
]);
var ACTION_DSL_HELP = `\u56FA\u5B9A\u52A8\u4F5C\u6E05\u5355 DSL\uFF08actions \u6570\u7EC4\uFF0C\u6309\u987A\u5E8F\u6267\u884C\uFF09\uFF1A
- {"tool":"goto","url":"http://..."} \u6253\u5F00\u9875\u9762
- {"tool":"click","locator":{...}} \u70B9\u51FB\u5143\u7D20\uFF0C\u53EF\u9009 timeout
- {"tool":"fill","locator":{...},"text":"..."} \u586B\u5199\u8F93\u5165\u6846
- {"tool":"press","key":"Enter","locator":{...}?} \u6309\u952E
- {"tool":"select","locator":{...},"value":"..."|"label":"..."|"index":0} \u4E0B\u62C9\u9009\u62E9
- {"tool":"wait_for","locator":{...}|"text":"..."|"url":"...","timeout":5000} \u6761\u4EF6\u7B49\u5F85
- {"tool":"wait","ms":500} \u77ED\u6682\u7B49\u5F85\uFF08\u4EC5\u7528\u4E8E\u52A8\u753B/\u8FC7\u6E21\uFF0C\u7981\u6B62\u5927\u6BB5\u56FA\u5B9A\u7B49\u5F85\uFF09
- {"tool":"expect_text","text":"...","absent":true?,"locator":{...}?,"timeout":5000} \u6821\u9A8C\u9875\u9762/\u533A\u57DF\u6587\u672C
- {"tool":"expect_api","method":"POST|PUT|DELETE|GET","url":"/prod-api/...","ok":true?,"timeout":10000} \u6821\u9A8C\u63A5\u53E3\u54CD\u5E94
- {"tool":"expect_url","url":"...","timeout":10000} \u6821\u9A8C\u5F53\u524D\u5730\u5740
- {"tool":"screenshot","path":"..."} \u53EF\u9009\u622A\u56FE\u7559\u8BC1
locator \u652F\u6301\uFF1A{"role":"button","name":"\u65B0\u589E"}\u3001{"label":"\u5C97\u4F4D\u540D\u79F0"}\u3001{"placeholder":"\u641C\u7D22\u5C97\u4F4D\u540D\u79F0"}\u3001{"text":"..."}\u3001{"css":"..."}\u3001{"row":"\u884C\u6587\u672C","button":"\u4FEE\u6539"}\uFF08\u8868\u683C\u884C\u5185\u6309\u94AE\uFF09\u3002
\u6587\u672C\u4E2D\u53EF\u4F7F\u7528\u53D8\u91CF {{STEP_SUFFIX}}\uFF08\u6BCF\u8F6E\u81EA\u52A8\u66FF\u6362\u4E3A\u552F\u4E00\u540E\u7F00\uFF0C\u7528\u4E8E QA_ \u6D4B\u8BD5\u6570\u636E\u547D\u540D\uFF09\u3002`;
function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function validateLocator(locator, index) {
  if (typeof locator === "string" && locator.trim()) return;
  if (!isObject(locator)) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C\u7684 locator \u5FC5\u987B\u662F\u5BF9\u8C61\u6216 CSS \u5B57\u7B26\u4E32`);
  const keys = ["role", "label", "placeholder", "text", "css", "selector", "testId", "row", "button", "name"];
  if (!keys.some((key) => locator[key] !== void 0 && locator[key] !== null && String(locator[key]).trim() !== "")) {
    throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C\u7684 locator \u7F3A\u5C11\u5B9A\u4F4D\u6761\u4EF6\uFF08role/label/placeholder/text/css/row+button\uFF09`);
  }
}
function normalizeActions(input, vars = null) {
  if (!Array.isArray(input)) throw new Error("actions \u5FC5\u987B\u662F\u6570\u7EC4");
  if (input.length === 0) throw new Error("actions \u4E0D\u80FD\u4E3A\u7A7A");
  if (input.length > 150) throw new Error("actions \u6700\u591A 150 \u4E2A\u52A8\u4F5C");
  const actions = input.map((raw, idx) => {
    const index = idx + 1;
    if (!isObject(raw)) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const tool = String(raw.tool || "").trim();
    if (!ALLOWED_TOOLS.has(tool)) {
      throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C tool \u4E0D\u652F\u6301\uFF1A${tool || "\uFF08\u7A7A\uFF09"}\uFF1B\u53EF\u7528\uFF1A${[...ALLOWED_TOOLS].join("\u3001")}`);
    }
    const action = { ...raw, tool };
    if (tool === "goto" && !String(action.url || "").trim()) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C goto \u7F3A\u5C11 url`);
    if (["click", "fill", "select"].includes(tool)) validateLocator(action.locator, index);
    if (tool === "fill" && action.text === void 0) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C fill \u7F3A\u5C11 text`);
    if (tool === "press" && !String(action.key || "").trim()) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C press \u7F3A\u5C11 key`);
    if (tool === "select" && action.value === void 0 && action.label === void 0 && action.index === void 0) {
      throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C select \u9700\u8981 value/label/index \u4E4B\u4E00`);
    }
    if (tool === "wait" && !(Number(action.ms) > 0)) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C wait \u9700\u8981\u6B63\u6574\u6570 ms`);
    if (tool === "wait_for" && !action.locator && !action.text && !action.url) {
      throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C wait_for \u9700\u8981 locator/text/url \u4E4B\u4E00`);
    }
    if (tool === "wait_for" && action.locator) validateLocator(action.locator, index);
    if (tool === "expect_text" && action.text === void 0) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C expect_text \u7F3A\u5C11 text`);
    if (tool === "expect_text" && action.locator) validateLocator(action.locator, index);
    if (tool === "expect_api" && !action.method && !action.url && action.ok === void 0 && action.status === void 0) {
      throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C expect_api \u81F3\u5C11\u9700\u8981 method/url/ok/status \u4E4B\u4E00`);
    }
    if (tool === "expect_url" && !String(action.url || "").trim()) throw new Error(`\u7B2C ${index} \u4E2A\u52A8\u4F5C expect_url \u7F3A\u5C11 url`);
    return vars ? substituteVars(action, vars) : action;
  });
  return actions;
}
function substituteVars(value, vars) {
  if (typeof value === "string") {
    return value.replace(/\{\{\s*([A-Z0-9_]+)\s*\}\}/g, (match, key) => {
      if (key === "STEP_SUFFIX") return String(vars.STEP_SUFFIX ?? match);
      if (key === "RUN_ID") return String(vars.RUN_ID ?? match);
      return match;
    });
  }
  if (Array.isArray(value)) return value.map((item) => substituteVars(item, vars));
  if (isObject(value)) {
    const out = {};
    for (const [key, val] of Object.entries(value)) out[key] = substituteVars(val, vars);
    return out;
  }
  return value;
}
function makeStepSuffix() {
  const now = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${now}${rand}`;
}
function textExcerpt(value, max = 80) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max)}\u2026` : text;
}

// src/action-executor.js
var sleep = (ms, signal) => new Promise((resolvePromise, reject) => {
  if (signal?.aborted) {
    reject(new Error("\u6267\u884C\u5DF2\u53D6\u6D88"));
    return;
  }
  const timer = setTimeout(() => {
    signal?.removeEventListener?.("abort", onAbort);
    resolvePromise();
  }, Math.max(0, ms));
  const onAbort = () => {
    clearTimeout(timer);
    reject(new Error("\u6267\u884C\u5DF2\u53D6\u6D88"));
  };
  signal?.addEventListener?.("abort", onAbort, { once: true });
});
function loadPlaywright(workspaceDir) {
  const bases = [join3(workspaceDir, "package.json"), join3(process.cwd(), "package.json")];
  for (const mod of ["playwright", "playwright-core"]) {
    for (const base of bases) {
      try {
        return createRequire(base)(mod);
      } catch {
      }
    }
  }
  throw new Error("\u5DE5\u4F5C\u533A\u672A\u5B89\u88C5 playwright\uFF08\u9700\u8981 playwright \u6216 playwright-core\uFF09");
}
function chromeExecutableCandidates() {
  const list = [];
  if (process.env.CHROME_PATH) list.push(process.env.CHROME_PATH);
  if (process.platform === "win32") {
    list.push(
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
    );
  } else if (process.platform === "darwin") {
    list.push("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");
  } else {
    list.push("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser");
  }
  return list.filter((path) => existsSync(path));
}
async function launchChromium(chromium, options) {
  const headless = options.headless !== false;
  const attempts = [];
  if (options.executablePath) attempts.push({ headless, executablePath: options.executablePath, timeout: 2e4 });
  attempts.push({ headless, timeout: 2e4 });
  attempts.push({ headless, channel: options.channel || "chrome", timeout: 2e4 });
  for (const candidate of chromeExecutableCandidates()) attempts.push({ headless, executablePath: candidate, timeout: 2e4 });
  let lastError;
  for (const args of attempts) {
    try {
      return await chromium.launch(args);
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`\u542F\u52A8 Chromium \u5931\u8D25\uFF1A${String(lastError?.message ?? lastError)}`);
}
function resolveStorageState(workspaceDir, options) {
  const raw = options.storageState ?? options.storage_state;
  if (!raw) return void 0;
  const path = isAbsolute(String(raw)) ? String(raw) : resolve2(workspaceDir, String(raw));
  if (!existsSync(path)) throw new Error(`storageState \u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${path}`);
  return path;
}
function matchUrlPattern(pattern, url) {
  if (!pattern) return true;
  const text = String(pattern);
  if (text.startsWith("/") && text.lastIndexOf("/") > 0) {
    const end = text.lastIndexOf("/");
    try {
      const flags = text.slice(end + 1) || "";
      return new RegExp(text.slice(1, end), flags).test(url);
    } catch {
    }
  }
  return url.includes(text);
}
function describeLocator(locator) {
  if (typeof locator === "string") return locator;
  if (locator.row && locator.button) return `${locator.row} \u884C\u5185\u300C${locator.button}\u300D`;
  if (locator.role) return `${locator.role}\u300C${locator.name ?? ""}\u300D`;
  if (locator.label) return `\u6807\u7B7E\u300C${locator.label}\u300D`;
  if (locator.placeholder) return `\u5360\u4F4D\u7B26\u300C${locator.placeholder}\u300D`;
  if (locator.text) return `\u6587\u672C\u300C${locator.text}\u300D`;
  if (locator.testId) return `testId\u300C${locator.testId}\u300D`;
  return String(locator.css || locator.selector || JSON.stringify(locator));
}
function maskValue(locator, text) {
  const hay = JSON.stringify(locator || "").toLowerCase();
  if (hay.includes("\u5BC6\u7801") || hay.includes("password") || hay.includes("passwd")) return "***";
  return textExcerpt(String(text ?? ""), 60);
}
function resolveLocator(page, locator) {
  if (typeof locator === "string" && locator.trim()) return page.locator(locator).first();
  if (!locator || typeof locator !== "object") throw new Error("locator \u683C\u5F0F\u65E0\u6548");
  const exact = locator.exact === true;
  if (locator.row && locator.button) {
    const rows = page.locator("tr, .vxe-body--row, .el-table__row").filter({ hasText: String(locator.row) });
    const row = rows.first();
    const buttonName = String(locator.button);
    return row.getByRole("button", { name: buttonName, exact: true }).or(row.getByText(buttonName, { exact: true })).first();
  }
  if (locator.role) {
    const opts = locator.name !== void 0 && locator.name !== null && String(locator.name).trim() !== "" ? { name: String(locator.name), exact } : {};
    return page.getByRole(String(locator.role), opts).first();
  }
  if (locator.label) return page.getByLabel(String(locator.label), { exact }).first();
  if (locator.placeholder) return page.getByPlaceholder(String(locator.placeholder), { exact }).first();
  if (locator.text) return page.getByText(String(locator.text), { exact }).first();
  if (locator.testId) return page.getByTestId(String(locator.testId)).first();
  if (locator.css) return page.locator(String(locator.css)).first();
  if (locator.selector) return page.locator(String(locator.selector)).first();
  throw new Error("locator \u7F3A\u5C11\u53EF\u7528\u5B9A\u4F4D\u65B9\u5F0F");
}
function clampTimeout(value, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return fallback;
  return Math.min(Math.max(Math.round(num), 200), 12e4);
}
function attachResponseLog(page) {
  const entries = [];
  const pending = [];
  page.on("response", (response) => {
    const request = response.request();
    const type = request.resourceType();
    if (type !== "xhr" && type !== "fetch") return;
    const entry = { method: request.method().toUpperCase(), url: response.url(), status: response.status(), ok: response.ok(), bodyText: "", at: Date.now() };
    entries.push(entry);
    pending.push(response.text().then((text) => {
      entry.bodyText = String(text || "").slice(0, 4e3);
    }).catch(() => {
    }));
  });
  return { entries, pending };
}
function apiMessageFromBody(bodyText) {
  if (!bodyText) return "";
  try {
    const parsed = JSON.parse(bodyText);
    const msg = parsed?.msg ?? parsed?.message ?? "";
    const code = parsed?.code !== void 0 ? ` code=${parsed.code}` : "";
    if (msg) return `${code} ${String(msg).slice(0, 120)}`.trim();
  } catch {
  }
  return "";
}
async function expectText(page, action, timeout, signal) {
  const target = String(action.text ?? "");
  const absent = action.absent === true;
  const exact = action.exact === true;
  const deadline = Date.now() + timeout;
  let lastText = "";
  while (true) {
    if (signal?.aborted) throw new Error("\u6267\u884C\u5DF2\u53D6\u6D88");
    try {
      if (action.locator) {
        lastText = await resolveLocator(page, action.locator).innerText({ timeout: Math.min(800, Math.max(200, deadline - Date.now())) });
      } else {
        lastText = await page.evaluate(() => document.body?.innerText || "");
      }
    } catch {
    }
    const hay = String(lastText ?? "");
    const matched = exact ? hay.trim() === target.trim() : hay.includes(target);
    if (absent ? !matched : matched) return { ok: true, lastText };
    if (Date.now() >= deadline) {
      const reason = absent ? `\u6587\u672C\u4ECD\u51FA\u73B0\u300C${target}\u300D` : `\u672A\u627E\u5230\u6587\u672C\u300C${target}\u300D`;
      throw new Error(`expect_text \u8D85\u65F6\uFF08${timeout}ms\uFF09\uFF1A${reason}\uFF1B\u5F53\u524D\u9875\u9762\u6587\u672C\uFF1A${textExcerpt(hay, 160)}`);
    }
    await sleep(150, signal);
  }
}
async function expectApi(page, responseLog, state, action, timeout, signal) {
  const deadline = Date.now() + timeout;
  const method = action.method ? String(action.method).toUpperCase() : "";
  const needOk = action.ok === true || action.status === void 0 && action.ok !== false;
  while (true) {
    if (signal?.aborted) throw new Error("\u6267\u884C\u5DF2\u53D6\u6D88");
    await Promise.race([Promise.all(responseLog.pending), sleep(120, signal)]);
    for (let i = state.apiCursor; i < responseLog.entries.length; i++) {
      const entry = responseLog.entries[i];
      if (method && entry.method !== method) continue;
      if (action.url && !matchUrlPattern(action.url, entry.url)) continue;
      if (action.status !== void 0 && entry.status !== Number(action.status)) continue;
      if (action.ok === true && !entry.ok) continue;
      if (action.ok === false && entry.ok) continue;
      if (action.bodyIncludes && !entry.bodyText.includes(String(action.bodyIncludes))) continue;
      if (!method && action.url && action.ok === void 0 && action.status === void 0 && !entry.ok) continue;
      state.apiCursor = i + 1;
      return entry;
    }
    if (Date.now() >= deadline) {
      const recent = responseLog.entries.slice(-8).map((e) => `${e.method} ${e.status} ${e.url}`).join(" | ");
      throw new Error(`expect_api \u8D85\u65F6\uFF08${timeout}ms\uFF09\uFF1A\u672A\u5339\u914D\u63A5\u53E3 ${method || "*"} ${action.url || ""}\uFF1B\u6700\u8FD1\u8BF7\u6C42\uFF1A${recent || "\uFF08\u65E0\uFF09"}`);
    }
    await sleep(150, signal);
  }
}
async function runActionScript({ workspaceDir, actions, options = {}, signal, runId = "" }) {
  const vars = { STEP_SUFFIX: options.stepSuffix || makeStepSuffix(), RUN_ID: runId };
  const normalized = normalizeActions(actions, vars);
  const timeoutMs = clampTimeout(options.timeoutMs, 3e5);
  const startedMs = Date.now();
  const evidence = [];
  const observations = [];
  const pw = loadPlaywright(workspaceDir);
  const storageState = resolveStorageState(workspaceDir, options);
  const browser = await launchChromium(pw.chromium, options);
  let context;
  try {
    context = await browser.newContext({
      headless: options.headless !== false,
      viewport: options.viewport || { width: 1440, height: 900 },
      ignoreHTTPSErrors: true,
      locale: "zh-CN",
      ...options.baseURL ? { baseURL: options.baseURL } : {},
      ...storageState ? { storageState } : {}
    });
    const page = await context.newPage();
    page.setDefaultTimeout(clampTimeout(options.actionTimeoutMs, 5e3));
    const responseLog = attachResponseLog(page);
    const state = { apiCursor: 0 };
    let checks = 0;
    let actionCount = 0;
    const checkAbort = () => {
      if (signal?.aborted) throw new Error("\u6267\u884C\u5DF2\u53D6\u6D88");
      if (Date.now() - startedMs > timeoutMs) throw new Error(`\u52A8\u4F5C\u811A\u672C\u6267\u884C\u8D85\u65F6\uFF08${timeoutMs}ms\uFF09`);
    };
    for (let i = 0; i < normalized.length; i++) {
      checkAbort();
      const action = normalized[i];
      const index = i + 1;
      const tool = action.tool;
      try {
        if (tool === "goto") {
          const timeout = clampTimeout(action.timeout, 3e4);
          await page.goto(String(action.url), { waitUntil: action.waitUntil || "domcontentloaded", timeout });
          evidence.push(`\u6253\u5F00\u9875\u9762\uFF1A${action.url}`);
        } else if (tool === "click") {
          const timeout = clampTimeout(action.timeout, 5e3);
          const locator = resolveLocator(page, action.locator);
          await locator.click({ timeout, button: action.button, clickCount: action.clickCount });
          evidence.push(`\u70B9\u51FB\uFF1A${describeLocator(action.locator)}`);
        } else if (tool === "fill") {
          const timeout = clampTimeout(action.timeout, 5e3);
          const locator = resolveLocator(page, action.locator);
          await locator.fill(String(action.text), { timeout });
          evidence.push(`\u586B\u5199\uFF1A${describeLocator(action.locator)} = ${maskValue(action.locator, action.text)}`);
        } else if (tool === "press") {
          const timeout = clampTimeout(action.timeout, 5e3);
          if (action.locator) await resolveLocator(page, action.locator).press(String(action.key), { timeout });
          else await page.keyboard.press(String(action.key));
          evidence.push(`\u6309\u952E\uFF1A${action.key}`);
        } else if (tool === "select") {
          const timeout = clampTimeout(action.timeout, 5e3);
          const locator = resolveLocator(page, action.locator);
          const option = action.value !== void 0 ? { value: action.value } : action.label !== void 0 ? { label: action.label } : { index: Number(action.index) };
          await locator.selectOption(option, { timeout });
          evidence.push(`\u9009\u62E9\uFF1A${describeLocator(action.locator)} = ${JSON.stringify(option)}`);
        } else if (tool === "wait") {
          const ms = Math.min(Number(action.ms), 1e4);
          await sleep(ms, signal);
          evidence.push(`\u7B49\u5F85\uFF1A${ms}ms`);
        } else if (tool === "wait_for") {
          const timeout = clampTimeout(action.timeout, 5e3);
          if (action.locator) {
            await resolveLocator(page, action.locator).waitFor({ state: action.state || "visible", timeout });
            evidence.push(`\u7B49\u5F85\u51FA\u73B0\uFF1A${describeLocator(action.locator)}`);
          } else if (action.text) {
            await page.getByText(String(action.text)).first().waitFor({ state: "visible", timeout });
            evidence.push(`\u7B49\u5F85\u6587\u672C\uFF1A${action.text}`);
          } else if (action.url) {
            const deadline = Date.now() + timeout;
            while (!matchUrlPattern(action.url, page.url())) {
              if (Date.now() >= deadline) throw new Error(`wait_for url \u8D85\u65F6\uFF08${timeout}ms\uFF09\uFF0C\u5F53\u524D ${page.url()}`);
              await sleep(150, signal);
            }
            evidence.push(`\u7B49\u5F85\u5730\u5740\uFF1A${action.url}`);
          }
        } else if (tool === "expect_text") {
          const timeout = clampTimeout(action.timeout, 5e3);
          await expectText(page, action, timeout, signal);
          checks++;
          evidence.push(`\u6821\u9A8C\uFF1Aexpect_text \u901A\u8FC7\uFF08${action.absent ? "\u4E0D\u542B" : "\u542B"}\u300C${textExcerpt(action.text, 80)}\u300D\uFF09`);
        } else if (tool === "expect_api") {
          const timeout = clampTimeout(action.timeout, 1e4);
          const entry = await expectApi(page, responseLog, state, action, timeout, signal);
          checks++;
          const bodyMessage = apiMessageFromBody(entry.bodyText);
          const line = `\u6821\u9A8C\uFF1Aexpect_api \u901A\u8FC7\uFF08${entry.method} ${entry.url} code=${entry.status}${bodyMessage ? ` ${bodyMessage}` : ""}\uFF09`;
          evidence.push(line);
          observations.push({ tool: "expect_api", method: entry.method, url: entry.url, status: entry.status, ok: entry.ok, message: bodyMessage, bodyText: entry.bodyText.slice(0, 1e3) });
        } else if (tool === "expect_url") {
          const timeout = clampTimeout(action.timeout, 1e4);
          const deadline = Date.now() + timeout;
          while (!matchUrlPattern(action.url, page.url())) {
            if (Date.now() >= deadline) throw new Error(`expect_url \u8D85\u65F6\uFF08${timeout}ms\uFF09\uFF1A\u5F53\u524D ${page.url()}\uFF0C\u671F\u671B ${action.url}`);
            await sleep(150, signal);
          }
          checks++;
          evidence.push(`\u6821\u9A8C\uFF1Aexpect_url \u901A\u8FC7\uFF08\u542B\u300C${textExcerpt(action.url, 80)}\u300D\uFF09`);
        } else if (tool === "screenshot") {
          const rawPath = String(action.path || `tests/reports/screenshots/action-step-${Date.now()}.png`);
          const filePath = isAbsolute(rawPath) ? rawPath : resolve2(workspaceDir, rawPath);
          await page.screenshot({ path: filePath, fullPage: action.fullPage === true });
          evidence.push(`\u622A\u56FE\uFF1A${filePath}`);
        }
        actionCount++;
      } catch (error) {
        const target = action.locator || action.text || action.url || "";
        const failed = new Error(`\u52A8\u4F5C #${index}\uFF08${tool}${target ? `\uFF0C${describeLocator(action.locator || action.text || action.url || "")}` : ""}\uFF09\u5931\u8D25\uFF1A${String(error?.message ?? error)}`);
        failed.actionIndex = index;
        failed.action = action;
        failed.evidence = evidence;
        throw failed;
      }
    }
    const summary = `\u52A8\u4F5C\u811A\u672C\u4E00\u6B21\u6267\u884C\u901A\u8FC7\uFF1A${actionCount} \u4E2A\u52A8\u4F5C\uFF08${checks} \u4E2A\u6821\u9A8C\uFF09`;
    return {
      ok: true,
      summary,
      evidence: evidence.slice(-200),
      observations: observations.slice(-30),
      actionCount,
      checkCount: checks,
      durationMs: Date.now() - startedMs,
      finalUrl: page.url(),
      variables: { STEP_SUFFIX: vars.STEP_SUFFIX }
    };
  } finally {
    try {
      await context?.close();
    } catch {
    }
    try {
      await browser.close();
    } catch {
    }
  }
}

// src/script-cache.js
import { createHash as createHash2 } from "node:crypto";
import { unlink as unlink2 } from "node:fs/promises";
import { join as join4 } from "node:path";
function scriptsDir(ws) {
  return join4(dataDir(ws), "scripts");
}
function scriptCacheFile(ws, bizlineId, version, stepId) {
  return join4(scriptsDir(ws), String(bizlineId), `v${Number(version)}`, `${String(stepId)}.json`);
}
function stepFingerprint(step) {
  const relevant = {
    title: step?.title || "",
    goal: step?.goal || "",
    description: step?.description || "",
    expected: step?.expected || "",
    menu_name: step?.menu_name || "",
    entry_name: step?.entry_name || "",
    button_name: step?.button_name || "",
    page_path: step?.page_path || "",
    material_ids: Array.isArray(step?.material_ids) ? step.material_ids : [],
    stage: step?.stage || "test"
  };
  return createHash2("sha256").update(JSON.stringify(relevant)).digest("hex").slice(0, 16);
}
async function readScriptCache(ws, ref) {
  const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId);
  const entry = await readJson(file, null).catch(() => null);
  if (!entry || !Array.isArray(entry.actions) || entry.actions.length === 0) return null;
  if (ref.fingerprint && entry.fingerprint && entry.fingerprint !== ref.fingerprint) return null;
  return { ...entry, file };
}
async function writeScriptCache(ws, ref, payload) {
  return withLock(`${ws}:scripts`, async () => {
    const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId);
    const existing = await readJson(file, null).catch(() => null);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const entry = {
      version: 1,
      bizlineId: ref.bizlineId,
      bizlineVersion: Number(ref.version),
      stepId: ref.stepId,
      stepTitle: payload.stepTitle || existing?.stepTitle || "",
      fingerprint: ref.fingerprint,
      summary: String(payload.summary || existing?.summary || "").trim(),
      actions: payload.actions,
      options: payload.options && typeof payload.options === "object" ? payload.options : {},
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      hitCount: existing?.hitCount || 0,
      passCount: existing?.passCount || 0,
      failCount: existing?.failCount || 0,
      consecutiveFails: 0,
      lastRunId: payload.runId || existing?.lastRunId || null
    };
    await writeJsonAtomic(file, entry);
    return entry;
  });
}
async function recordScriptCacheResult(ws, ref, { passed, runId = null, hit = true } = {}) {
  return withLock(`${ws}:scripts`, async () => {
    const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId);
    const entry = await readJson(file, null).catch(() => null);
    if (!entry) return null;
    if (hit) entry.hitCount = Number(entry.hitCount || 0) + 1;
    if (passed) {
      entry.passCount = Number(entry.passCount || 0) + 1;
      entry.consecutiveFails = 0;
    } else {
      entry.failCount = Number(entry.failCount || 0) + 1;
      entry.consecutiveFails = Number(entry.consecutiveFails || 0) + 1;
    }
    if (runId) entry.lastRunId = runId;
    entry.lastResult = passed ? "passed" : "failed";
    entry.lastRunAt = (/* @__PURE__ */ new Date()).toISOString();
    entry.updatedAt = entry.lastRunAt;
    await writeJsonAtomic(file, entry);
    return entry;
  });
}
async function deleteScriptCache(ws, ref) {
  const file = scriptCacheFile(ws, ref.bizlineId, ref.version, ref.stepId);
  try {
    await unlink2(file);
  } catch {
  }
}
var captureContexts = /* @__PURE__ */ new Map();
var pendingScripts = /* @__PURE__ */ new Map();
function setActionCaptureContext(sessionId, context) {
  if (!sessionId) return;
  captureContexts.set(sessionId, context);
  pendingScripts.delete(sessionId);
}
function capturePendingActionScript(sessionId, script) {
  if (!sessionId || !captureContexts.has(sessionId)) return false;
  pendingScripts.set(sessionId, script);
  return true;
}
function takePendingActionScript(sessionId) {
  const script = pendingScripts.get(sessionId) || null;
  pendingScripts.delete(sessionId);
  captureContexts.delete(sessionId);
  return script;
}
function clearActionCapture(sessionId) {
  if (!sessionId) return;
  pendingScripts.delete(sessionId);
  captureContexts.delete(sessionId);
}

// src/runner.js
var activeRuns = /* @__PURE__ */ new Map();
var workspaceActiveRun = /* @__PURE__ */ new Map();
var RunnerError = class extends Error {
  constructor(message, code = "RUN_ERROR", details) {
    super(message);
    this.code = code;
    this.details = details;
  }
};
function activeRunId(workspaceDir) {
  return workspaceActiveRun.get(workspaceDir) ?? null;
}
function workspaceOfAgent(ctx, agent) {
  try {
    const wd = ctx.get("workingDirectory");
    const dir = wd?.get?.(agent?.session);
    if (typeof dir === "string" && dir) return dir;
  } catch {
  }
  return agent?.session?.header?.cwd || process.cwd();
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
var TERMINAL = /* @__PURE__ */ new Set(["passed", "failed", "cancelled", "error"]);
function stepStatusLabel(status) {
  return { pending: "\u5F85\u6267\u884C", running: "\u6267\u884C\u4E2D", passed: "\u901A\u8FC7", failed: "\u5931\u8D25", cancelled: "\u5DF2\u53D6\u6D88", skipped: "\u5DF2\u8DF3\u8FC7" }[status] || status;
}
function channelLabel(step) {
  if (step.channel === "terminal") return "\u7EC8\u7AEF";
  if (step.execSource === "script_cache") return "\u52A8\u4F5C\u811A\u672C(\u7F13\u5B58)";
  return "\u4F1A\u8BDD";
}
async function patchRun(workspaceDir, runId, mutate) {
  return withLock(`${workspaceDir}:run:${runId}`, async () => {
    const run = await readRun(workspaceDir, runId);
    const result = await mutate(run);
    await saveRunRecord(workspaceDir, result || run);
    return result || run;
  });
}
async function writeRunReport(workspaceDir, run) {
  const md = [];
  md.push(`# \u8BD5\u91D1\u77F3\u8FD0\u884C\u62A5\u544A\uFF1A${run.bizlineName} v${run.version}`);
  md.push("");
  md.push(`- \u8FD0\u884C ID\uFF1A${run.id}`);
  md.push(`- \u4E1A\u52A1\u7EBF\uFF1A${run.bizlineName}\uFF08${run.domain || "\u672A\u5206\u7EC4"}\uFF09`);
  md.push(`- \u7248\u672C\uFF1Av${run.version}`);
  md.push(`- \u72B6\u6001\uFF1A${run.status}`);
  md.push(`- \u5F00\u59CB\uFF1A${run.startedAt || "-"}`);
  md.push(`- \u7ED3\u675F\uFF1A${run.finishedAt || "-"}`);
  md.push(`- \u6458\u8981\uFF1A${run.summary || "-"}`);
  md.push("");
  md.push("## \u6B65\u9AA4\u7ED3\u679C");
  md.push("");
  for (const step of run.steps) {
    md.push(`### ${step.title}\uFF08${stepStatusLabel(step.status)} \xB7 ${channelLabel(step)}\uFF09`);
    md.push("");
    if (step.error) md.push(`- \u9519\u8BEF\uFF1A${step.error}`);
    if (step.durationMs != null) md.push(`- \u8017\u65F6\uFF1A${step.durationMs} ms`);
    if (step.sessionId) md.push(`- \u4F1A\u8BDD\uFF1A${step.sessionId}`);
    if (step.output) {
      md.push("");
      md.push("```");
      md.push(String(step.output).slice(0, 6e3));
      md.push("```");
    }
    md.push("");
  }
  if (run.heal) {
    md.push("## \u5931\u8D25\u5206\u6790\u4E0E\u81EA\u6108");
    md.push("");
    md.push(`- \u72B6\u6001\uFF1A${run.heal.status}`);
    if (run.heal.verdict) md.push(`- \u5224\u5B9A\uFF1A${run.heal.verdict}`);
    if (run.heal.summary) md.push(`- \u7ED3\u8BBA\uFF1A${run.heal.summary}`);
    if (run.heal.rationale) md.push(`- \u4F9D\u636E\uFF1A${run.heal.rationale}`);
    if (run.heal.proposalVersion) md.push(`- \u5F85\u542F\u7528\u7248\u672C\uFF1Av${run.heal.proposalVersion}`);
    if (run.heal.reason) md.push(`- \u8BF4\u660E\uFF1A${run.heal.reason}`);
    if (run.heal.error) md.push(`- \u9519\u8BEF\uFF1A${run.heal.error}`);
    md.push("");
  }
  const mdText = md.join("\n");
  const rows = run.steps.map((step) => `<tr>
    <td>${escapeHtml(step.title)}</td>
    <td>${escapeHtml(channelLabel(step))}</td>
    <td>${escapeHtml(stepStatusLabel(step.status))}</td>
    <td>${step.durationMs != null ? `${step.durationMs} ms` : "-"}</td>
    <td>${escapeHtml(step.error || "")}</td>
  </tr>`).join("");
  const detailBlocks = run.steps.filter((s) => s.output || s.error).map((step) => `<details>
    <summary>${escapeHtml(step.title)} \xB7 ${escapeHtml(stepStatusLabel(step.status))}</summary>
    ${step.error ? `<p class="err">${escapeHtml(step.error)}</p>` : ""}
    ${step.output ? `<pre>${escapeHtml(String(step.output).slice(0, 12e3))}</pre>` : ""}
  </details>`).join("");
  const healBlock = run.heal ? `<section class="heal">
    <h2>\u5931\u8D25\u5206\u6790\u4E0E\u81EA\u6108</h2>
    <p>\u72B6\u6001\uFF1A${escapeHtml(run.heal.status)}${run.heal.verdict ? ` \xB7 \u5224\u5B9A\uFF1A${escapeHtml(run.heal.verdict)}` : ""}</p>
    ${run.heal.summary ? `<p>\u7ED3\u8BBA\uFF1A${escapeHtml(run.heal.summary)}</p>` : ""}
    ${run.heal.rationale ? `<p>\u4F9D\u636E\uFF1A${escapeHtml(run.heal.rationale)}</p>` : ""}
    ${run.heal.proposalVersion ? `<p>\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v${run.heal.proposalVersion}</p>` : ""}
    ${run.heal.reason ? `<p>\u8BF4\u660E\uFF1A${escapeHtml(run.heal.reason)}</p>` : ""}
    ${run.heal.error ? `<p class="err">${escapeHtml(run.heal.error)}</p>` : ""}
  </section>` : "";
  const color = run.status === "passed" ? "#1a7f37" : run.status === "failed" || run.status === "error" ? "#cf222e" : "#9a6700";
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>\u8BD5\u91D1\u77F3\u8FD0\u884C\u62A5\u544A \xB7 ${escapeHtml(run.bizlineName)}</title>
<style>
body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;max-width:960px;margin:32px auto;padding:0 20px;color:#1f2328;line-height:1.6}
h1{font-size:22px;margin:0 0 12px} h2{font-size:17px;margin-top:24px}
.meta{color:#59636e;font-size:13px} .status{display:inline-block;padding:2px 10px;border-radius:999px;color:#fff;background:${color};font-size:12px}
table{border-collapse:collapse;width:100%;font-size:13px;margin-top:12px} th,td{border:1px solid #d0d7de;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#f6f8fa} pre{background:#f6f8fa;padding:12px;border-radius:6px;overflow:auto;font-size:12px;white-space:pre-wrap}
details{margin-top:10px} .err{color:#cf222e} .heal{margin-top:20px;padding:12px 16px;border:1px solid #d0d7de;border-radius:8px;background:#f6f8fa}
</style></head><body>
<h1>\u8BD5\u91D1\u77F3\u8FD0\u884C\u62A5\u544A \xB7 ${escapeHtml(run.bizlineName)} v${run.version}</h1>
<p><span class="status">${escapeHtml(run.status)}</span></p>
<p class="meta">\u8FD0\u884C ID\uFF1A${escapeHtml(run.id)} \xB7 \u57DF\uFF1A${escapeHtml(run.domain || "\u672A\u5206\u7EC4")} \xB7 \u5F00\u59CB\uFF1A${escapeHtml(run.startedAt || "-")} \xB7 \u7ED3\u675F\uFF1A${escapeHtml(run.finishedAt || "-")}</p>
<p>${escapeHtml(run.summary || "")}</p>
<h2>\u6B65\u9AA4\u7ED3\u679C</h2>
<table><thead><tr><th>\u6B65\u9AA4</th><th>\u901A\u9053</th><th>\u72B6\u6001</th><th>\u8017\u65F6</th><th>\u9519\u8BEF</th></tr></thead><tbody>${rows}</tbody></table>
<h2>\u6B65\u9AA4\u8BE6\u60C5</h2>
${detailBlocks || "<p>\u6682\u65E0\u8BE6\u60C5</p>"}
${healBlock}
</body></html>`;
  const dir = runDir(workspaceDir, run.id);
  await mkdir3(dir, { recursive: true });
  await writeFile3(join5(dir, "report.md"), mdText, "utf8");
  await writeFile3(join5(dir, "report.html"), html, "utf8");
  run.reportPath = "report.html";
  run.reportMarkdownPath = "report.md";
  return run;
}
async function startRun(ctx, options) {
  const { workspaceDir, bizlineId, version, modelSelection, source = "ui" } = options;
  if (!bizlineId) throw new RunnerError("\u7F3A\u5C11 bizline_id", "INVALID");
  if (workspaceActiveRun.has(workspaceDir)) {
    throw new RunnerError("\u8BE5\u5DE5\u4F5C\u533A\u5DF2\u6709\u6B63\u5728\u8FD0\u884C\u7684\u6D4B\u8BD5\uFF0C\u8BF7\u7B49\u5F85\u5B8C\u6210\u6216\u5148\u53D6\u6D88", "RUN_BUSY");
  }
  const meta = await getBizline(workspaceDir, bizlineId);
  if (meta.deletedAt) throw new RunnerError("\u4E1A\u52A1\u7EBF\u5728\u56DE\u6536\u7AD9\u4E2D\uFF0C\u8BF7\u5148\u6062\u590D\u540E\u518D\u8FD0\u884C", "INVALID");
  if (meta.enabled === false) throw new RunnerError("\u4E1A\u52A1\u7EBF\u5DF2\u505C\u7528\uFF0C\u4E0D\u80FD\u53D1\u8D77\u8FD0\u884C\uFF1B\u8BF7\u5148\u5728\u4E1A\u52A1\u7EBF\u7EF4\u62A4\u4E2D\u542F\u7528", "INVALID");
  const readiness = await checkRunReadiness(workspaceDir);
  if (!readiness.ok) throw new RunnerError(readiness.issues.join("\uFF1B") || "\u9879\u76EE\u914D\u7F6E\u4E0D\u5B8C\u6574\uFF0C\u65E0\u6CD5\u53D1\u8D77\u8FD0\u884C", "INVALID");
  const versionNumber = version != null && version !== "" ? Number(version) : meta.activeVersion;
  if (!Number.isInteger(versionNumber)) throw new RunnerError("version \u5FC5\u987B\u662F\u6574\u6570", "INVALID");
  const versionData = await readVersion(workspaceDir, bizlineId, versionNumber);
  if (versionData.status === "dismissed") throw new RunnerError("\u8BE5\u7248\u672C\u5DF2\u88AB\u5FFD\u7565\uFF0C\u4E0D\u80FD\u8FD0\u884C", "INVALID");
  const project = await getProject(workspaceDir);
  const runId = `run_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const run = {
    id: runId,
    bizlineId,
    bizlineName: meta.name,
    domain: meta.domain || "\u672A\u5206\u7EC4",
    version: versionNumber,
    versionStatus: versionData.status,
    source,
    status: "running",
    startedAt: now,
    finishedAt: null,
    currentStepIndex: 0,
    model: null,
    steps: versionData.steps.map((step) => ({
      stepId: step.id,
      title: step.title,
      channel: step.exec?.kind === "terminal" ? "terminal" : "session",
      status: "pending",
      startedAt: null,
      finishedAt: null,
      durationMs: null,
      exitCode: null,
      output: null,
      error: null,
      sessionId: null,
      evidenceFile: null
    })),
    summary: null,
    heal: null,
    reportPath: null,
    reportMarkdownPath: null,
    jobId: null,
    readinessWarnings: readiness.warnings || [],
    configSnapshot: null
  };
  await createRunRecord(workspaceDir, run);
  workspaceActiveRun.set(workspaceDir, runId);
  const controller = new AbortController();
  const runtime = { controller, promise: null, workspaceDir, sessionHandle: null };
  activeRuns.set(runId, runtime);
  await updateLastRun(workspaceDir, bizlineId, { runId, status: "running", version: versionNumber, startedAt: now, finishedAt: null });
  let started = false;
  const launch = (job) => {
    if (started) return;
    started = true;
    runtime.promise = executeRun(ctx, workspaceDir, run, versionData, controller, runtime, modelSelection, job);
  };
  const jobs = ctx.get("jobs");
  let registered = false;
  if (jobs?.start) {
    try {
      jobs.start({
        kind: "touchstone-run",
        label: `\u8BD5\u91D1\u77F3\u8FD0\u884C\uFF1A${meta.name} v${versionNumber}`,
        description: `\u4E1A\u52A1\u7EBF\u300C${meta.name}\u300Dv${versionNumber}`,
        run: (job) => {
          run.jobId = job.id;
          void saveRunRecord(workspaceDir, run);
          launch(job);
          const done = runtime.promise.then((result) => ({
            status: result.status === "cancelled" ? "killed" : result.status === "passed" ? "completed" : "failed",
            detail: result.summary || void 0,
            result: JSON.stringify({ runId: result.id, status: result.status })
          })).catch((error) => ({ status: "failed", detail: String(error?.message ?? error) }));
          return { cancel: () => {
            void cancelRun(ctx, workspaceDir, resultId(runId));
          }, done };
        }
      });
      registered = true;
    } catch {
      registered = false;
    }
  }
  if (!registered) launch(null);
  return { run, meta, versionData, project };
}
function resultId(runId) {
  return runId;
}
async function executeRun(ctx, workspaceDir, run, versionData, controller, runtime, modelSelection, job) {
  const project = await getProject(workspaceDir);
  const bizlineMeta = await getBizline(workspaceDir, run.bizlineId).catch(() => null);
  const runConfig = await loadRunConfig(workspaceDir).catch(() => null);
  if (runConfig) {
    run.configSnapshot = {
      envId: runConfig.environment?.id ?? null,
      envName: runConfig.environment?.name ?? null,
      baseUrl: runConfig.environment?.baseUrl ?? null,
      accountRoles: runConfig.accounts.map((a) => ({ id: a.id, roleLabel: a.roleLabel, username: a.username })),
      materialIds: runConfig.materials.map((m) => m.id),
      menuSyncedAt: runConfig.menuSync?.syncedAt ?? null,
      rules: runConfig.rules.map((r) => ({ id: r.id, title: r.title }))
    };
  }
  const ms = resolveModelSelection(ctx, modelSelection);
  run.model = ms ? { provider: ms.provider, model: ms.model } : null;
  let sessionHandle = null;
  let cancelled = false;
  const save = async () => {
    await saveRunRecord(workspaceDir, run);
  };
  const progress = (line) => {
    try {
      job?.updateProgress?.(line);
    } catch {
    }
  };
  const ensureSession = async () => {
    if (sessionHandle) return sessionHandle;
    if (!ms) throw new Error("\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF0C\u65E0\u6CD5\u6267\u884C\u4F1A\u8BDD\u901A\u9053\u6B65\u9AA4");
    sessionHandle = await createRunSession(ctx, workspaceDir, ms);
    runtime.sessionHandle = sessionHandle;
    return sessionHandle;
  };
  try {
    await save();
    const stepsDef = versionData.steps;
    for (let i = 0; i < run.steps.length; i++) {
      if (controller.signal.aborted) {
        cancelled = true;
        break;
      }
      const stepRun = run.steps[i];
      const stepDef = stepsDef[i];
      run.currentStepIndex = i;
      stepRun.status = "running";
      stepRun.startedAt = (/* @__PURE__ */ new Date()).toISOString();
      const startedMs = Date.now();
      progress(`${i + 1}/${run.steps.length} ${stepRun.title}`);
      await save();
      try {
        if (stepRun.channel === "terminal") {
          const shell = ctx.get("shell");
          if (!shell) throw new Error("dsh shell \u670D\u52A1\u4E0D\u53EF\u7528");
          const command = stepDef.exec?.command;
          if (!command) throw new Error("\u7EC8\u7AEF\u901A\u9053\u6B65\u9AA4\u7F3A\u5C11\u6267\u884C\u547D\u4EE4");
          const timeoutMs = Number(stepDef.exec?.timeoutMs) || Number(project.settings?.stepTimeoutMs) || 3e5;
          const handle = await shell.execute(shell.resolve({ command, workdir: workspaceDir, timeoutMs, signal: controller.signal }));
          const result = await handle.result();
          stepRun.exitCode = result.exitCode;
          const stdout = String(result.stdout?.text ?? "");
          const stderr = String(result.stderr?.text ?? "");
          stepRun.output = `${stdout}${stderr ? `
[stderr]
${stderr}` : ""}`.trim().slice(0, 2e4);
          stepRun.evidenceFile = await writeRunEvidence(
            workspaceDir,
            run.id,
            `${String(i + 1).padStart(2, "0")}-${stepRun.stepId}.log`,
            `Command: ${command}
Exit: ${result.exitCode}
TimedOut: ${result.timedOut}
Aborted: ${result.aborted}

STDOUT:
${stdout}

STDERR:
${stderr}`
          );
          if (controller.signal.aborted || result.aborted) {
            stepRun.status = "cancelled";
            stepRun.error = "\u8FD0\u884C\u5DF2\u53D6\u6D88";
            cancelled = true;
          } else if (result.timedOut) {
            stepRun.status = "failed";
            stepRun.error = `\u547D\u4EE4\u6267\u884C\u8D85\u65F6\uFF08${timeoutMs} ms\uFF09`;
          } else if (result.exitCode !== 0) {
            stepRun.status = "failed";
            stepRun.error = `\u547D\u4EE4\u9000\u51FA\u7801\u4E3A ${result.exitCode}`;
          } else {
            stepRun.status = "passed";
          }
        } else {
          const cacheRef = {
            bizlineId: run.bizlineId,
            version: run.version,
            stepId: stepDef.id,
            fingerprint: stepFingerprint(stepDef)
          };
          let handled = false;
          let replayFailure = null;
          const cached = await readScriptCache(workspaceDir, cacheRef).catch(() => null);
          if (cached) {
            try {
              const result = await runActionScript({
                workspaceDir,
                actions: cached.actions,
                options: {
                  ...cached.options,
                  ...runConfig?.environment?.baseUrl && !cached.options?.baseURL ? { baseURL: String(runConfig.environment.baseUrl).replace(/\/+$/, "") } : {}
                },
                signal: controller.signal,
                runId: run.id
              });
              stepRun.status = "passed";
              stepRun.summary = cached.summary || result.summary;
              stepRun.details = `\u52A8\u4F5C\u811A\u672C\u7F13\u5B58\u56DE\u653E\u901A\u8FC7\uFF08${result.actionCount} \u4E2A\u52A8\u4F5C / ${result.checkCount} \u4E2A\u6821\u9A8C\uFF09`;
              stepRun.output = (result.evidence || []).join("\n").slice(0, 2e4);
              stepRun.evidenceFile = await writeRunEvidence(
                workspaceDir,
                run.id,
                `${String(i + 1).padStart(2, "0")}-${stepRun.stepId}.md`,
                `# \u52A8\u4F5C\u811A\u672C\u7F13\u5B58\u56DE\u653E

## \u7F13\u5B58\u4FE1\u606F

- \u4E1A\u52A1\u7EBF\uFF1A${run.bizlineId}
- \u7248\u672C\uFF1Av${run.version}
- \u6B65\u9AA4\uFF1A${stepRun.stepId}\uFF08${stepRun.title}\uFF09
- \u52A8\u4F5C\u6570\uFF1A${cached.actions.length}

## \u52A8\u4F5C\u6E05\u5355

\`\`\`json
${JSON.stringify(cached.actions, null, 2)}
\`\`\`

## \u6267\u884C\u8BC1\u636E

${(result.evidence || []).join("\n")}
`
              );
              stepRun.execSource = "script_cache";
              await recordScriptCacheResult(workspaceDir, cacheRef, { passed: true, runId: run.id }).catch(() => {
              });
              handled = true;
            } catch (error) {
              if (controller.signal.aborted) {
                stepRun.status = "cancelled";
                stepRun.error = "\u8FD0\u884C\u5DF2\u53D6\u6D88";
                cancelled = true;
                handled = true;
              } else {
                replayFailure = error;
                await recordScriptCacheResult(workspaceDir, cacheRef, { passed: false, runId: run.id }).catch(() => {
                });
              }
            }
          }
          if (!handled) {
            const handle = await ensureSession();
            let contextBlock = buildStepContextBlock({
              bizline: bizlineMeta ? { ...bizlineMeta, name: bizlineMeta.name || run.bizlineName, domain: bizlineMeta.domain || run.domain } : { name: run.bizlineName, domain: run.domain },
              step: stepDef,
              config: runConfig,
              workspaceDir
            });
            if (replayFailure) {
              contextBlock += `
\u3010\u7F13\u5B58\u52A8\u4F5C\u811A\u672C\u56DE\u653E\u5931\u8D25\u3011${String(replayFailure.message || replayFailure).slice(0, 500)}
\u8BF7\u91CD\u65B0\u751F\u6210\u52A8\u4F5C\u811A\u672C\u6216\u5B9A\u4F4D\u95EE\u9898\uFF0C\u901A\u8FC7\u540E\u4F1A\u8986\u76D6\u7F13\u5B58\u3002`;
            }
            const prompt = buildStepPrompt({ bizline: { name: run.bizlineName, domain: run.domain }, step: stepDef, version: run.version, workspaceDir, contextBlock });
            const sessionId = handle.agent.id;
            setActionCaptureContext(sessionId, { ...cacheRef, runId: run.id });
            try {
              const { reply, toolCalls } = await runAgentTurn(ctx, handle.agent, prompt, controller.signal);
              stepRun.sessionId = sessionId;
              stepRun.output = reply.slice(0, 2e4);
              stepRun.evidenceFile = await writeRunEvidence(
                workspaceDir,
                run.id,
                `${String(i + 1).padStart(2, "0")}-${stepRun.stepId}.md`,
                `# \u6B65\u9AA4\u63D0\u793A\u8BCD

${prompt}

# \u6A21\u578B\u56DE\u590D

${reply}

# \u5DE5\u5177\u8C03\u7528

${(toolCalls || []).join("\n") || "\uFF08\u65E0\uFF09"}`
              );
              if (controller.signal.aborted) {
                stepRun.status = "cancelled";
                stepRun.error = "\u8FD0\u884C\u5DF2\u53D6\u6D88";
                cancelled = true;
                clearActionCapture(sessionId);
              } else {
                const parsed = parseStepResult(reply);
                stepRun.status = parsed.passed ? "passed" : "failed";
                stepRun.summary = parsed.summary;
                stepRun.details = parsed.details;
                if (!parsed.passed) {
                  stepRun.error = parsed.summary || (parsed.parseError ? "\u65E0\u6CD5\u89E3\u6790\u6B65\u9AA4\u7ED3\u8BBA" : "\u6B65\u9AA4\u5224\u5B9A\u5931\u8D25");
                  if (parsed.details) stepRun.error = `${stepRun.error}\uFF1A${parsed.details.slice(0, 500)}`;
                  clearActionCapture(sessionId);
                } else {
                  const pending = takePendingActionScript(sessionId);
                  if (pending?.actions?.length) {
                    await writeScriptCache(workspaceDir, cacheRef, {
                      stepTitle: stepRun.title,
                      summary: pending.summary || parsed.summary || "",
                      actions: pending.actions,
                      options: pending.options || {},
                      runId: run.id
                    }).catch(() => {
                    });
                    stepRun.cacheSaved = true;
                  } else if (replayFailure) {
                    await deleteScriptCache(workspaceDir, cacheRef).catch(() => {
                    });
                  }
                }
              }
            } catch (error) {
              clearActionCapture(sessionId);
              throw error;
            }
          }
        }
      } catch (error) {
        const aborted = controller.signal.aborted || error?.name === "AbortError";
        stepRun.status = aborted ? "cancelled" : "failed";
        stepRun.error = aborted ? "\u8FD0\u884C\u5DF2\u53D6\u6D88" : String(error?.message ?? error);
        if (aborted) cancelled = true;
      }
      stepRun.finishedAt = (/* @__PURE__ */ new Date()).toISOString();
      stepRun.durationMs = Date.now() - startedMs;
      await save();
      if (stepRun.status === "failed" || stepRun.status === "cancelled") {
        if (cancelled) break;
        break;
      }
    }
    const failedStep = run.steps.find((s) => s.status === "failed");
    const cancelledStep = run.steps.find((s) => s.status === "cancelled");
    if (cancelled || controller.signal.aborted || cancelledStep) {
      run.status = "cancelled";
      run.summary = "\u8FD0\u884C\u5DF2\u53D6\u6D88";
    } else if (failedStep) {
      run.status = "failed";
      run.summary = `\u6B65\u9AA4\u300C${failedStep.title}\u300D\u5931\u8D25\uFF1A${failedStep.error || "\u672A\u77E5\u539F\u56E0"}`;
    } else {
      run.status = "passed";
      run.summary = `\u5168\u90E8 ${run.steps.length} \u4E2A\u6B65\u9AA4\u901A\u8FC7`;
    }
    run.finishedAt = (/* @__PURE__ */ new Date()).toISOString();
    run.currentStepIndex = run.steps.length;
    await writeRunReport(workspaceDir, run);
    await save();
    await updateLastRun(workspaceDir, run.bizlineId, {
      runId: run.id,
      status: run.status,
      version: run.version,
      startedAt: run.startedAt,
      finishedAt: run.finishedAt,
      summary: run.summary
    });
    if (run.status === "failed" && failedStep) {
      const healEnabled = project.settings?.healEnabled !== false && Number(project.settings?.maxHealPerRun ?? 1) > 0;
      if (healEnabled) {
        run.heal = { status: "running", stepId: failedStep.stepId, startedAt: (/* @__PURE__ */ new Date()).toISOString() };
        await save();
        const failedIndex = run.steps.findIndex((s) => s.stepId === failedStep.stepId);
        analyzeFailure(ctx, workspaceDir, run.id, failedIndex, modelSelection).catch(() => {
        });
      } else {
        run.heal = { status: "skipped", reason: "\u9879\u76EE\u914D\u7F6E\u5DF2\u5173\u95ED\u81EA\u6108\u5206\u6790" };
        await save();
      }
    }
  } catch (error) {
    run.status = "error";
    run.summary = `\u8FD0\u884C\u5185\u90E8\u9519\u8BEF\uFF1A${error?.message ?? error}`;
    run.finishedAt = (/* @__PURE__ */ new Date()).toISOString();
    try {
      await writeRunReport(workspaceDir, run);
      await save();
      await updateLastRun(workspaceDir, run.bizlineId, {
        runId: run.id,
        status: "error",
        version: run.version,
        startedAt: run.startedAt,
        finishedAt: run.finishedAt,
        summary: run.summary
      });
    } catch {
    }
  } finally {
    if (sessionHandle) {
      try {
        await sessionHandle.dispose();
      } catch {
      }
      runtime.sessionHandle = null;
    }
    activeRuns.delete(run.id);
    if (workspaceActiveRun.get(workspaceDir) === run.id) workspaceActiveRun.delete(workspaceDir);
  }
  return run;
}
async function cancelRun(ctx, workspaceDir, runId) {
  const run = await readRun(workspaceDir, runId);
  if (TERMINAL.has(run.status)) return { ok: true, run, alreadyFinished: true };
  const runtime = activeRuns.get(runId);
  if (!runtime) return { ok: false, message: "\u8FD0\u884C\u4E0D\u5728\u5F53\u524D\u8FDB\u7A0B\u4E2D\u6216\u5DF2\u7ED3\u675F", run };
  runtime.controller.abort();
  try {
    runtime.sessionHandle?.agent?.cancel?.({ kind: "user" });
  } catch {
  }
  return { ok: true, run, cancelRequested: true };
}
var sleep2 = (ms) => new Promise((resolve3) => setTimeout(resolve3, ms));
async function waitForRun(ctx, workspaceDir, runId, options = {}) {
  const timeoutMs = Math.max(0, Number(options.timeoutMs ?? 3e4));
  const signal = options.signal;
  const runtime = activeRuns.get(runId);
  const deadline = Date.now() + timeoutMs;
  while (true) {
    if (signal?.aborted) throw abortError();
    const run = await readRun(workspaceDir, runId);
    if (TERMINAL.has(run.status)) return { finished: true, run };
    if (Date.now() >= deadline) return { finished: false, run };
    const remaining = Math.min(500, Math.max(50, deadline - Date.now()));
    if (runtime?.promise && timeoutMs > 0) {
      await Promise.race([runtime.promise.then(() => {
      }).catch(() => {
      }), sleep2(remaining)]);
    } else {
      await sleep2(remaining);
    }
  }
}
function mergeHealChanges(step, changes) {
  const allowed = ["title", "goal", "description", "expected", "menu_name", "entry_name", "button_name"];
  const next = { ...step };
  for (const field of allowed) {
    if (changes[field] !== void 0 && changes[field] !== null) next[field] = String(changes[field]);
  }
  if (changes.exec && typeof changes.exec === "object") {
    const kind = changes.exec.kind === "terminal" ? "terminal" : "session";
    const exec = { kind };
    const command = changes.exec.command !== void 0 ? String(changes.exec.command ?? "").trim() : step.exec?.command || "";
    if (command) exec.command = command;
    const timeoutMs = Number(changes.exec.timeoutMs);
    if (Number.isFinite(timeoutMs) && timeoutMs > 0) exec.timeoutMs = timeoutMs;
    next.exec = exec;
  }
  return next;
}
async function analyzeFailure(ctx, workspaceDir, runId, failedIndex, modelSelection) {
  const setHeal = async (heal, regenerateReport = true) => {
    const updated = await patchRun(workspaceDir, runId, (run) => {
      run.heal = heal;
      return run;
    });
    if (regenerateReport) {
      try {
        await writeRunReport(workspaceDir, updated);
        await saveRunRecord(workspaceDir, updated);
      } catch {
      }
    }
    return updated;
  };
  try {
    const run = await readRun(workspaceDir, runId);
    const stepRun = run.steps[failedIndex];
    if (!stepRun) return setHeal({ status: "skipped", reason: "\u672A\u627E\u5230\u5931\u8D25\u6B65\u9AA4\u8BB0\u5F55" });
    const meta = await getBizline(workspaceDir, run.bizlineId);
    const ms = resolveModelSelection(ctx, modelSelection);
    if (!ms) return setHeal({ status: "skipped", reason: "\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF0C\u8DF3\u8FC7\u81EA\u6108\u5206\u6790" });
    if (meta.latestVersion !== run.version) {
      return setHeal({ status: "skipped", reason: `\u4E1A\u52A1\u7EBF\u5DF2\u6709\u66F4\u65B0\u7248\u672C v${meta.latestVersion}\uFF0C\u8DF3\u8FC7\u81EA\u52A8\u751F\u6210` });
    }
    const version = await readVersion(workspaceDir, run.bizlineId, run.version);
    const failedStep = version.steps.find((s) => s.id === stepRun.stepId) || version.steps[failedIndex];
    if (!failedStep) return setHeal({ status: "skipped", reason: "\u7248\u672C\u4E2D\u672A\u627E\u5230\u5931\u8D25\u6B65\u9AA4" });
    const healConfig = await loadRunConfig(workspaceDir).catch(() => null);
    const prompt = buildHealPrompt({ bizline: meta, version, failedStep, stepResult: stepRun, workspaceDir, environment: healConfig?.environment || null });
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir, prompt, modelSelection: ms });
    const parsed = extractJson(reply);
    if (!parsed || typeof parsed.verdict !== "string") {
      return setHeal({ status: "failed", error: "\u6A21\u578B\u672A\u8FD4\u56DE\u53EF\u89E3\u6790\u7684\u81EA\u6108\u5206\u6790 JSON", raw: String(reply || "").slice(0, 1e3) });
    }
    const verdict = ["step_outdated", "product_bug", "environment_issue", "unknown"].includes(parsed.verdict) ? parsed.verdict : "unknown";
    const summary = typeof parsed.summary === "string" ? parsed.summary : "";
    const rationale = typeof parsed.rationale === "string" ? parsed.rationale : "";
    if (verdict !== "step_outdated") {
      return setHeal({ status: "diagnosed", verdict, summary, rationale, finishedAt: (/* @__PURE__ */ new Date()).toISOString() });
    }
    const changes = parsed.changes && typeof parsed.changes === "object" ? parsed.changes : null;
    if (!changes) {
      return setHeal({ status: "diagnosed", verdict, summary, rationale, reason: "\u5224\u5B9A\u4E3A\u6B65\u9AA4\u8FC7\u65F6\u4F46\u672A\u7ED9\u51FA\u4FEE\u6539\u5185\u5BB9", finishedAt: (/* @__PURE__ */ new Date()).toISOString() });
    }
    const weakens = parsed.weakensAssertion === true || Boolean(failedStep.expected && typeof changes.expected === "string" && !changes.expected.trim());
    if (weakens) {
      return setHeal({ status: "rejected", verdict, summary, rationale, reason: "\u5EFA\u8BAE\u5F31\u5316\u4E86\u9A8C\u6536\u6807\u51C6\uFF0C\u5DF2\u62D2\u7EDD\u751F\u6210\u65B0\u7248\u672C", finishedAt: (/* @__PURE__ */ new Date()).toISOString() });
    }
    const nextStep = mergeHealChanges(failedStep, changes);
    const nextSteps = version.steps.map((s) => s.id === failedStep.id ? nextStep : s);
    try {
      const applied = await applySteps(workspaceDir, {
        bizlineId: meta.id,
        baseVersion: version.version,
        steps: nextSteps,
        note: `\u81EA\u6108\u5EFA\u8BAE\uFF1A${summary || rationale || failedStep.title}`,
        source: "self_heal",
        createdBy: "self-heal",
        analysis: { runId, verdict, summary, rationale, failedStepId: failedStep.id }
      });
      return setHeal({
        status: "proposed",
        verdict,
        summary,
        rationale,
        proposalVersion: applied.version.version,
        diffSummary: applied.summary,
        finishedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      return setHeal({
        status: "skipped",
        verdict,
        summary,
        rationale,
        reason: `\u751F\u6210\u5F85\u542F\u7528\u7248\u672C\u5931\u8D25\uFF1A${error?.message ?? error}`,
        finishedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  } catch (error) {
    try {
      await setHeal({ status: "failed", error: String(error?.message ?? error), finishedAt: (/* @__PURE__ */ new Date()).toISOString() });
    } catch {
    }
  }
}

// src/git.js
import { execFile } from "node:child_process";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var syncRunning = /* @__PURE__ */ new Map();
async function git(workspaceDir, args, timeout = 15e3) {
  const { stdout } = await execFileAsync("git", args, {
    cwd: workspaceDir,
    windowsHide: true,
    timeout,
    maxBuffer: 8 * 1024 * 1024
  });
  return stdout.trim();
}
function isGitSyncing(workspaceDir) {
  return syncRunning.has(workspaceDir);
}
async function getGitStatus(ctx, workspaceDir, options = {}) {
  const { initialize = true } = options;
  let isGit = false;
  try {
    isGit = await git(workspaceDir, ["rev-parse", "--is-inside-work-tree"]) === "true";
  } catch {
    isGit = false;
  }
  if (!isGit) {
    return { isGit: false, head: null, branch: null, lastSyncCommit: null, lastSyncAt: null, pending: false, commitCount: 0, commits: [], lastResult: null, syncing: false };
  }
  let head = null;
  try {
    head = await git(workspaceDir, ["rev-parse", "HEAD"]);
  } catch {
    head = null;
  }
  let branch = null;
  try {
    branch = await git(workspaceDir, ["rev-parse", "--abbrev-ref", "HEAD"]);
  } catch {
    branch = null;
  }
  if (branch === "HEAD") branch = head ? head.slice(0, 7) : null;
  let sync = await readSync(workspaceDir);
  let initialized = false;
  let reset = false;
  if (head && !sync.lastSyncCommit && initialize) {
    sync = {
      ...sync,
      lastSyncCommit: head,
      lastSyncAt: (/* @__PURE__ */ new Date()).toISOString(),
      lastBranch: branch
    };
    await writeSync(workspaceDir, sync);
    initialized = true;
  } else if (head && sync.lastSyncCommit) {
    try {
      await git(workspaceDir, ["cat-file", "-e", `${sync.lastSyncCommit}^{commit}`]);
    } catch {
      sync = {
        ...sync,
        lastSyncCommit: head,
        lastSyncAt: (/* @__PURE__ */ new Date()).toISOString(),
        lastBranch: branch,
        lastResult: {
          type: "reset",
          at: (/* @__PURE__ */ new Date()).toISOString(),
          summary: "\u539F\u6765\u7684\u540C\u6B65\u70B9\u63D0\u4EA4\u5DF2\u4E0D\u5B58\u5728\uFF08\u53EF\u80FD\u662F\u5386\u53F2\u6539\u5199\uFF09\uFF0C\u5DF2\u91CD\u7F6E\u4E3A\u5F53\u524D HEAD",
          affected: []
        }
      };
      await writeSync(workspaceDir, sync);
      reset = true;
    }
  }
  const pending = Boolean(head && sync.lastSyncCommit && head !== sync.lastSyncCommit);
  let commitCount = 0;
  let commits = [];
  if (pending) {
    try {
      commitCount = Number(await git(workspaceDir, ["rev-list", "--count", `${sync.lastSyncCommit}..${head}`])) || 0;
    } catch {
      commitCount = 0;
    }
    try {
      commits = (await git(workspaceDir, ["log", "--oneline", "--no-decorate", "-n", "15", `${sync.lastSyncCommit}..${head}`])).split(/\r?\n/).filter(Boolean);
    } catch {
      commits = [];
    }
  }
  return {
    isGit: true,
    head,
    branch,
    lastSyncCommit: sync.lastSyncCommit,
    lastSyncAt: sync.lastSyncAt,
    pending,
    commitCount,
    commits,
    lastResult: sync.lastResult ?? null,
    initialized,
    reset,
    syncing: isGitSyncing(workspaceDir)
  };
}
async function syncGit(ctx, workspaceDir, options = {}) {
  const status = await getGitStatus(ctx, workspaceDir);
  if (!status.isGit) return { ok: false, code: "NOT_GIT", message: "\u5F53\u524D\u5DE5\u4F5C\u533A\u4E0D\u662F Git \u4ED3\u5E93" };
  if (!status.pending) {
    const metas2 = await listBizlines(workspaceDir);
    return {
      ok: true,
      upToDate: true,
      status,
      summary: status.lastResult?.summary || "\u6CA1\u6709\u65B0\u7684\u4EE3\u7801\u63D0\u4EA4",
      affected: [],
      impactedBizlines: metas2.filter((m) => m.impacted).map((m) => ({ bizlineId: m.id, name: m.name, impacted: m.impacted }))
    };
  }
  const modelSelection = resolveModelSelection(ctx, options.modelSelection);
  if (!modelSelection) {
    return { ok: false, code: "NO_MODEL", message: "\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF0C\u65E0\u6CD5\u5206\u6790\u4EE3\u7801\u53D8\u66F4\u5F71\u54CD\uFF1B\u8BF7\u5148\u5728 dsh \u4E2D\u8BBE\u7F6E\u9ED8\u8BA4\u6A21\u578B", status };
  }
  const from = status.lastSyncCommit;
  const to = status.head;
  let commits = "";
  let diffStat = "";
  try {
    commits = await git(workspaceDir, ["log", "--oneline", "--no-decorate", "-n", "50", `${from}..${to}`]);
  } catch {
    commits = status.commits.join("\n");
  }
  try {
    diffStat = (await git(workspaceDir, ["diff", "--stat", `${from}..${to}`])).slice(0, 12e3);
    const names = (await git(workspaceDir, ["diff", "--name-only", `${from}..${to}`])).slice(0, 6e3);
    diffStat = `${diffStat}

Changed files:
${names}`;
  } catch {
    diffStat = "";
  }
  const metas = await listBizlines(workspaceDir);
  const bizlinesWithSteps = [];
  for (const meta of metas) {
    try {
      const latest = await readVersion(workspaceDir, meta.id, meta.latestVersion);
      bizlinesWithSteps.push({ ...meta, steps: latest.steps });
    } catch {
      bizlinesWithSteps.push({ ...meta, steps: [] });
    }
  }
  let menuMap = "";
  try {
    const menus = await readMenus(workspaceDir);
    menuMap = (menus.items || []).slice(0, 250).map((p) => `- ${p.menuChain || p.name || ""} => ${p.routePath || ""}${p.component ? ` [${p.component}]` : ""}`).join("\n");
  } catch {
    menuMap = "";
  }
  const prompt = buildGitImpactPrompt({ commits, diffStat, bizlines: bizlinesWithSteps, workspaceDir, menuMap });
  let analysis;
  try {
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir, prompt, modelSelection, signal: options.signal });
    analysis = extractJson(reply);
  } catch (error) {
    return { ok: false, code: "ANALYSIS_FAILED", message: `\u4EE3\u7801\u53D8\u66F4\u5F71\u54CD\u5206\u6790\u5931\u8D25\uFF1A${error?.message ?? error}`, status };
  }
  if (!analysis || !Array.isArray(analysis.affected)) {
    return { ok: false, code: "ANALYSIS_INVALID", message: "\u6A21\u578B\u672A\u8FD4\u56DE\u53EF\u89E3\u6790\u7684\u5F71\u54CD\u5206\u6790\u7ED3\u679C\uFF08\u7F3A\u5C11 affected \u6570\u7EC4\uFF09", status };
  }
  const summary = typeof analysis.summary === "string" ? analysis.summary : "";
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const affected = [];
  for (const entry of analysis.affected) {
    if (!entry || typeof entry.bizlineId !== "string") continue;
    let meta;
    try {
      meta = await getBizline(workspaceDir, entry.bizlineId);
    } catch {
      continue;
    }
    const reason = typeof entry.reason === "string" ? entry.reason : "";
    let proposalVersion = null;
    if (Array.isArray(entry.updatedSteps) && entry.updatedSteps.length > 0) {
      try {
        const applied = await applySteps(workspaceDir, {
          bizlineId: meta.id,
          baseVersion: meta.latestVersion,
          steps: entry.updatedSteps,
          note: `Git \u6539\u52A8\u5F71\u54CD\uFF1A${reason || summary || "\u6B65\u9AA4\u9700\u8C03\u6574"}`,
          source: "git",
          createdBy: "git-sync",
          analysis: { commit: to, from, reason, summary }
        });
        proposalVersion = applied.version.version;
      } catch (error) {
        affected.push({ bizlineId: meta.id, name: meta.name, reason, proposalVersion: null, applyError: String(error?.message ?? error) });
        continue;
      }
    }
    await markImpacted(workspaceDir, meta.id, { commit: to, from, at: now, reason, summary, proposalVersion });
    affected.push({ bizlineId: meta.id, name: meta.name, reason, proposalVersion });
  }
  const lastResult = {
    type: "sync",
    at: now,
    from,
    to,
    branch: status.branch,
    commitCount: status.commitCount,
    summary,
    affected
  };
  const sync = await readSync(workspaceDir);
  sync.lastSyncCommit = to;
  sync.lastSyncAt = now;
  sync.lastBranch = status.branch;
  sync.lastResult = lastResult;
  await writeSync(workspaceDir, sync);
  const nextStatus = await getGitStatus(ctx, workspaceDir, { initialize: false });
  return { ok: true, upToDate: false, status: nextStatus, summary, affected, affectedBizlines: affected.map((a) => a.bizlineId) };
}
function triggerGitSync(ctx, workspaceDir, options = {}) {
  let promise = syncRunning.get(workspaceDir);
  if (!promise) {
    promise = syncGit(ctx, workspaceDir, options).finally(() => {
      syncRunning.delete(workspaceDir);
    });
    syncRunning.set(workspaceDir, promise);
  }
  if (options.wait) return promise;
  promise.catch(() => {
  });
  return null;
}

// src/tools.js
var str = (description, extra = {}) => ({ type: "string", description, ...extra });
var int = (description, extra = {}) => ({ type: "integer", description, ...extra });
var STEP_PARAM_SCHEMA = {
  type: "object",
  description: "\u6B65\u9AA4\u5B9A\u4E49\uFF1B\u4FEE\u6539\u5DF2\u6709\u6B65\u9AA4\u8BF7\u4FDD\u7559\u5176 id\uFF0C\u672A\u63D0\u53CA\u7684\u6B65\u9AA4\u539F\u6837\u4FDD\u7559",
  properties: {
    id: str("\u6B65\u9AA4 ID\uFF08\u5DF2\u6709\u6B65\u9AA4\u5FC5\u987B\u4FDD\u7559\uFF1B\u65B0\u589E\u6B65\u9AA4\u53EF\u7701\u7565\uFF09"),
    title: str("\u6B65\u9AA4\u6807\u9898"),
    goal: str("\u76EE\u6807\uFF1A\u8FD9\u4E00\u6B65\u8981\u5B8C\u6210/\u9A8C\u8BC1\u4EC0\u4E48\uFF08\u4E1A\u52A1\u8BED\u8A00\uFF09"),
    menu_name: str("\u83DC\u5355\u540D\u79F0\uFF08\u53EF\u9009\uFF09"),
    entry_name: str("\u5165\u53E3\u540D\u79F0\uFF08\u53EF\u9009\uFF09"),
    button_name: str("\u6309\u94AE\u540D\u79F0\uFF08\u53EF\u9009\uFF09"),
    description: str("\u64CD\u4F5C\u8BF4\u660E"),
    expected: str("\u9A8C\u6536\u6807\u51C6\uFF08\u53EF\u89C2\u5BDF\u7684\u4E1A\u52A1\u7ED3\u679C\uFF0C\u4E0D\u8981\u5199\u6B7B\u63D0\u793A\u539F\u6587\uFF0C\u4E0D\u8981\u5F31\u5316\u6216\u6E05\u7A7A\uFF09"),
    page_path: str("\u9875\u9762\u5730\u5740/\u7AD9\u5185\u8DEF\u7531\uFF08\u53EF\u9009\uFF0C\u5982 /system/auth/dept\uFF1B\u53EF\u4ECE\u9879\u76EE\u83DC\u5355\u5339\u914D\uFF09"),
    material_ids: { type: "array", items: { type: "string" }, description: "\u7ED1\u5B9A\u7684\u6D4B\u8BD5\u7D20\u6750 id \u5217\u8868\uFF08\u53EF\u9009\uFF09" },
    stage: { type: "string", enum: ["prepare", "check", "test"], description: "\u6B65\u9AA4\u9636\u6BB5\uFF1Aprepare \u6570\u636E\u51C6\u5907 / check \u524D\u7F6E\u68C0\u67E5 / test \u4E1A\u52A1\u6D4B\u8BD5\uFF08\u9ED8\u8BA4 test\uFF09" },
    data_meta: { type: "object", description: "\u9636\u6BB5\u5143\u6570\u636E\uFF08\u53EF\u9009\uFF09", additionalProperties: true },
    exec: {
      type: "object",
      description: '\u6267\u884C\u901A\u9053\uFF1A{ kind: "session" | "terminal", command?: string, timeoutMs?: number }\uFF1B\u9ED8\u8BA4 session\uFF1Bterminal \u5FC5\u987B\u63D0\u4F9B command',
      properties: {
        kind: { type: "string", enum: ["session", "terminal"] },
        command: str("\u7EC8\u7AEF\u901A\u9053\u6267\u884C\u7684\u547D\u4EE4/\u811A\u672C\uFF08terminal \u5FC5\u586B\uFF09"),
        timeoutMs: { type: "integer", description: "\u547D\u4EE4\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF0C\u53EF\u9009\uFF09" }
      },
      additionalProperties: true
    }
  },
  additionalProperties: true
};
function defineTool(tool) {
  return {
    name: tool.name,
    description: tool.description,
    parameters: {
      type: "object",
      properties: tool.properties ?? {},
      required: tool.required ?? [],
      additionalProperties: false
    },
    output: {
      schema: { type: "object" },
      render: (_args, value) => [{ type: "text", text: JSON.stringify(value, null, 2) }],
      presentationMeta: (_args, value) => value
    },
    execute: tool.execute
  };
}
function versionSummary(version) {
  return {
    version: version.version,
    status: version.status,
    source: version.source,
    note: version.note,
    baseVersion: version.baseVersion,
    createdAt: version.createdAt,
    analysis: version.analysis ?? null
  };
}
function registerTools(ctx) {
  const tools = ctx.get("tools");
  if (!tools) return;
  const list = [
    defineTool({
      name: "touchstone_project_status",
      description: "\u67E5\u770B\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u8BD5\u91D1\u77F3\u6982\u89C8\uFF1A\u4E1A\u52A1\u7EBF\u6570\u91CF\u3001\u751F\u6548/\u5F85\u542F\u7528\u7248\u672C\u7EDF\u8BA1\u3001\u8FD0\u884C\u4E2D\u7684\u6D4B\u8BD5\u3001Git \u540C\u6B65\u72B6\u6001\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const metas = await listBizlines(ws);
        let proposedCount = 0;
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id);
          proposedCount += versions.filter((v) => v.status === "proposed").length;
        }
        const gitStatus = await getGitStatus(ctx, ws);
        return {
          ok: true,
          workspaceDir: ws,
          bizlineCount: metas.length,
          proposedVersionCount: proposedCount,
          activeRunId: activeRunId(ws),
          git: {
            isGit: gitStatus.isGit,
            branch: gitStatus.branch,
            head: gitStatus.head,
            pending: gitStatus.pending,
            commitCount: gitStatus.commitCount
          },
          bizlines: metas.map((m) => ({ id: m.id, name: m.name, domain: m.domain, activeVersion: m.activeVersion, latestVersion: m.latestVersion }))
        };
      }
    }),
    defineTool({
      name: "touchstone_bizline_list",
      description: "\u5217\u51FA\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4E1A\u52A1\u7EBF\uFF08\u542B\u6240\u5C5E\u57DF\u3001\u751F\u6548\u7248\u672C\u3001\u6700\u65B0\u7248\u672C\u3001\u5F85\u542F\u7528\u7248\u672C\u3001Git \u53D7\u5F71\u54CD\u6807\u8BB0\u3001\u6700\u8FD1\u8FD0\u884C\uFF09\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const metas = await listBizlines(ws);
        const bizlines = [];
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id);
          bizlines.push({
            id: meta.id,
            name: meta.name,
            domain: meta.domain,
            description: meta.description,
            activeVersion: meta.activeVersion,
            latestVersion: meta.latestVersion,
            proposedVersions: versions.filter((v) => v.status === "proposed").map((v) => ({ version: v.version, source: v.source, note: v.note })),
            impacted: meta.impacted,
            lastRun: meta.lastRun
          });
        }
        return { ok: true, count: bizlines.length, activeRunId: activeRunId(ws), bizlines };
      }
    }),
    defineTool({
      name: "touchstone_bizline_get",
      description: "\u8BFB\u53D6\u5355\u6761\u4E1A\u52A1\u7EBF\u8BE6\u60C5\u4E0E\u6307\u5B9A\u7248\u672C\uFF08\u9ED8\u8BA4\u6700\u65B0\u7248\u672C\uFF09\u7684\u5B8C\u6574\u6B65\u9AA4\uFF08\u542B\u7A33\u5B9A step id\uFF09\uFF0C\u4FEE\u6539\u6B65\u9AA4\u524D\u5FC5\u987B\u5148\u8C03\u7528\u672C\u5DE5\u5177\u3002",
      properties: {
        bizline_id: str("\u4E1A\u52A1\u7EBF ID\uFF08\u5982 bl_xxxx\uFF09"),
        version: int("\u8981\u8BFB\u53D6\u7684\u7248\u672C\u53F7\uFF08\u53EF\u9009\uFF0C\u9ED8\u8BA4\u6700\u65B0\u7248\u672C\uFF09")
      },
      required: ["bizline_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const meta = await getBizline(ws, String(args.bizline_id));
        const versions = await listVersions(ws, meta.id);
        const targetVersion = args.version != null ? Number(args.version) : meta.latestVersion;
        const version = await readVersion(ws, meta.id, targetVersion);
        let diff = null;
        if (version.version !== meta.activeVersion) {
          try {
            const active = await readVersion(ws, meta.id, meta.activeVersion);
            diff = diffSteps(active.steps, version.steps);
          } catch {
            diff = null;
          }
        }
        return {
          ok: true,
          bizline: meta,
          version: {
            bizlineId: version.bizlineId,
            version: version.version,
            status: version.status,
            source: version.source,
            note: version.note,
            baseVersion: version.baseVersion,
            createdAt: version.createdAt,
            steps: version.steps,
            analysis: version.analysis ?? null
          },
          versions: versions.map(versionSummary),
          diffToActive: diff
        };
      }
    }),
    defineTool({
      name: "touchstone_bizline_create",
      description: "\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u65B0\u5EFA\u4E00\u6761\u4E1A\u52A1\u7EBF\uFF08\u521D\u59CB\u7248\u672C v1 \u76F4\u63A5\u751F\u6548\uFF09\u3002steps \u5B57\u6BB5\u683C\u5F0F\u89C1\u6B65\u9AA4 schema\uFF1B\u4E0D\u586B\u5219\u521B\u5EFA\u4E00\u4E2A\u5360\u4F4D\u6B65\u9AA4\u3002",
      properties: {
        name: str("\u4E1A\u52A1\u7EBF\u540D\u79F0\uFF08\u5FC5\u586B\uFF09"),
        domain: str("\u6240\u5C5E\u57DF\uFF08\u9ED8\u8BA4\u201C\u672A\u5206\u7EC4\u201D\uFF09"),
        description: str("\u4E1A\u52A1\u7EBF\u8BF4\u660E"),
        dependencies: str("\u524D\u7F6E\u4F9D\u8D56"),
        criteria: str("\u901A\u8FC7\u6807\u51C6"),
        cleanup: str("\u6E05\u7406\u8BF4\u660E"),
        prerequisites: { type: "array", items: { type: "object", additionalProperties: true }, description: "\u524D\u7F6E\u6570\u636E\u8981\u6C42\u5217\u8868\uFF08\u53EF\u9009\uFF09" },
        steps: { type: "array", items: STEP_PARAM_SCHEMA, description: "\u6B65\u9AA4\u5217\u8868\uFF08\u53EF\u9009\uFF09" },
        note: str("\u7248\u672C\u5907\u6CE8")
      },
      required: ["name"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const result = await createBizline(ws, {
          name: args.name,
          domain: args.domain,
          description: args.description,
          dependencies: args.dependencies,
          criteria: args.criteria,
          cleanup: args.cleanup,
          prerequisites: args.prerequisites,
          steps: args.steps,
          note: args.note,
          source: "chat",
          createdBy: "chat"
        });
        return {
          ok: true,
          bizline: result.bizline,
          version: result.version.version,
          status: result.version.status,
          message: `\u5DF2\u521B\u5EFA\u4E1A\u52A1\u7EBF\u300C${result.bizline.name}\u300D\uFF08${result.bizline.id}\uFF09\uFF0C\u521D\u59CB\u7248\u672C v1 \u5DF2\u751F\u6548`
        };
      }
    }),
    defineTool({
      name: "touchstone_bizline_apply_steps",
      description: "\u57FA\u4E8E base_version \u539F\u5B50\u63D0\u4EA4\u4E1A\u52A1\u7EBF\u7684\u5B8C\u6574\u65B0\u6B65\u9AA4\u5217\u8868\uFF0C\u751F\u6210\u4E00\u4E2A\u201C\u5F85\u542F\u7528\u7248\u672C\u201D\uFF08\u4E0D\u4F1A\u81EA\u52A8\u751F\u6548\uFF0C\u8FD0\u884C\u9ED8\u8BA4\u4ECD\u7528\u751F\u6548\u7248\u672C\uFF09\u3002\u4FEE\u6539\u524D\u5FC5\u987B\u5148\u8C03\u7528 touchstone_bizline_get \u5E76\u4FDD\u7559\u672A\u6539\u52A8\u6B65\u9AA4\u7684 id\u3002",
      properties: {
        bizline_id: str("\u4E1A\u52A1\u7EBF ID"),
        base_version: int("\u5F53\u524D\u6700\u65B0\u7248\u672C\u53F7\uFF08\u6765\u81EA touchstone_bizline_get \u7684 bizline.latestVersion\uFF09"),
        steps: { type: "array", items: STEP_PARAM_SCHEMA, description: "\u5B8C\u6574\u7684\u6B65\u9AA4\u6570\u7EC4\uFF08\u542B\u672A\u4FEE\u6539\u7684\u6B65\u9AA4\uFF09" },
        note: str("\u672C\u6B21\u4FEE\u6539\u8BF4\u660E\uFF08\u4E00\u53E5\u8BDD\uFF09")
      },
      required: ["bizline_id", "base_version", "steps"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const result = await applySteps(ws, {
          bizlineId: String(args.bizline_id),
          baseVersion: Number(args.base_version),
          steps: args.steps,
          note: args.note,
          source: "chat",
          createdBy: "chat"
        });
        return {
          ok: true,
          bizlineId: result.bizline.id,
          bizlineName: result.bizline.name,
          newVersion: result.version.version,
          status: result.version.status,
          activeVersion: result.bizline.activeVersion,
          latestVersion: result.bizline.latestVersion,
          diff: result.diff,
          diffSummary: result.summary,
          note: result.version.note,
          message: `\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v${result.version.version}\uFF08\u5F53\u524D\u751F\u6548\u7248\u672C\u4ECD\u4E3A v${result.bizline.activeVersion}\uFF09\u3002\u8BF7\u5728\u754C\u9762\u70B9\u51FB\u201C\u8BBE\u4E3A\u751F\u6548\u201D\u6216\u4F7F\u7528\u547D\u4EE4 /touchstone-activate \u5207\u6362\u3002`
        };
      }
    }),
    defineTool({
      name: "touchstone_bizline_versions",
      description: "\u67E5\u770B\u67D0\u6761\u4E1A\u52A1\u7EBF\u7684\u5168\u90E8\u7248\u672C\u5217\u8868\uFF08\u542B\u72B6\u6001\u3001\u6765\u6E90\u3001\u8BF4\u660E\u4E0E\u65F6\u95F4\uFF09\u3002",
      properties: { bizline_id: str("\u4E1A\u52A1\u7EBF ID") },
      required: ["bizline_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const meta = await getBizline(ws, String(args.bizline_id));
        const versions = await listVersions(ws, meta.id);
        return { ok: true, bizlineId: meta.id, name: meta.name, activeVersion: meta.activeVersion, latestVersion: meta.latestVersion, versions: versions.map(versionSummary) };
      }
    }),
    defineTool({
      name: "touchstone_run_start",
      description: "\u53D1\u8D77\u4E00\u6761\u4E1A\u52A1\u7EBF\u7684\u6D4B\u8BD5\u8FD0\u884C\uFF08\u540E\u53F0\u6267\u884C\uFF09\uFF0C\u9ED8\u8BA4\u4F7F\u7528\u5F53\u524D\u751F\u6548\u7248\u672C\uFF1B\u53EF\u6307\u5B9A version \u7528\u5F85\u542F\u7528\u7248\u672C\u8DD1\u4E00\u6B21\u3002\u7ACB\u5373\u8FD4\u56DE runId\u3002",
      properties: {
        bizline_id: str("\u4E1A\u52A1\u7EBF ID"),
        version: int("\u53EF\u9009\u7684\u7248\u672C\u53F7\uFF08\u9ED8\u8BA4\u4F7F\u7528\u751F\u6548\u7248\u672C\uFF09")
      },
      required: ["bizline_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const preferred = exec.agent?.model?.current?.();
        const { run } = await startRun(ctx, {
          workspaceDir: ws,
          bizlineId: String(args.bizline_id),
          version: args.version,
          modelSelection: preferred,
          source: "chat"
        });
        return {
          ok: true,
          runId: run.id,
          bizlineId: run.bizlineId,
          bizlineName: run.bizlineName,
          version: run.version,
          status: run.status,
          message: `\u5DF2\u53D1\u8D77\u8FD0\u884C ${run.id}\uFF08${run.bizlineName} v${run.version}\uFF09\uFF0C\u53EF\u8C03\u7528 touchstone_run_wait \u7B49\u5F85\u6216 touchstone_run_get \u67E5\u8BE2`
        };
      }
    }),
    defineTool({
      name: "touchstone_run_get",
      description: "\u67E5\u770B\u67D0\u6B21\u6D4B\u8BD5\u8FD0\u884C\u7684\u8FDB\u5EA6\u3001\u5404\u6B65\u9AA4\u7ED3\u679C\u6458\u8981\u4E0E\u81EA\u6108\u72B6\u6001\u3002",
      properties: { run_id: str("\u8FD0\u884C ID\uFF08run_xxx\uFF09") },
      required: ["run_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const run = await readRun(ws, String(args.run_id));
        return { ok: true, run };
      }
    }),
    defineTool({
      name: "touchstone_run_list",
      description: "\u5217\u51FA\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u6D4B\u8BD5\u8FD0\u884C\u8BB0\u5F55\uFF08\u53EF\u6309\u4E1A\u52A1\u7EBF\u8FC7\u6EE4\uFF09\u3002",
      properties: {
        bizline_id: str("\u4E1A\u52A1\u7EBF ID\uFF08\u53EF\u9009\uFF09"),
        limit: int("\u6700\u591A\u8FD4\u56DE\u6761\u6570\uFF08\u9ED8\u8BA4 10\uFF09")
      },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const runs = await listRuns(ws, args.bizline_id ? String(args.bizline_id) : void 0);
        const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 50);
        return {
          ok: true,
          runs: runs.slice(0, limit).map((r) => ({
            id: r.id,
            bizlineId: r.bizlineId,
            bizlineName: r.bizlineName,
            version: r.version,
            status: r.status,
            startedAt: r.startedAt,
            finishedAt: r.finishedAt,
            summary: r.summary,
            healStatus: r.heal?.status ?? null,
            healProposalVersion: r.heal?.proposalVersion ?? null
          }))
        };
      }
    }),
    defineTool({
      name: "touchstone_run_cancel",
      description: "\u53D6\u6D88\u4E00\u6B21\u6B63\u5728\u8FD0\u884C\u7684\u6D4B\u8BD5\u3002",
      properties: { run_id: str("\u8FD0\u884C ID") },
      required: ["run_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const result = await cancelRun(ctx, ws, String(args.run_id));
        return { ok: result.ok, message: result.alreadyFinished ? "\u8FD0\u884C\u5DF2\u7ED3\u675F\uFF0C\u65E0\u9700\u53D6\u6D88" : result.ok ? "\u5DF2\u8BF7\u6C42\u53D6\u6D88\u8FD0\u884C" : result.message, status: result.run?.status };
      }
    }),
    defineTool({
      name: "touchstone_run_wait",
      description: "\u7B49\u5F85\u4E00\u6B21\u6D4B\u8BD5\u8FD0\u884C\u7ED3\u675F\uFF08\u53EF\u8BBE\u8D85\u65F6\uFF09\uFF1B\u8D85\u65F6\u8FD4\u56DE finished=false \u4E14\u4E0D\u7B97\u9519\u8BEF\uFF0C\u53EF\u7EE7\u7EED\u7B49\u5F85\u3002",
      properties: {
        run_id: str("\u8FD0\u884C ID"),
        timeout_ms: int("\u7B49\u5F85\u8D85\u65F6\u6BEB\u79D2\u6570\uFF08\u9ED8\u8BA4 30000\uFF09")
      },
      required: ["run_id"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const timeoutMs = Math.min(Math.max(Number(args.timeout_ms) || 3e4, 1e3), 6e5);
        const result = await waitForRun(ctx, ws, String(args.run_id), { timeoutMs, signal: exec.signal });
        const run = result.run;
        return {
          ok: true,
          finished: result.finished,
          runId: run.id,
          status: run.status,
          summary: run.summary,
          steps: run.steps.map((s) => ({ stepId: s.stepId, title: s.title, channel: s.channel, status: s.status, error: s.error })),
          heal: run.heal,
          reportPath: run.reportPath,
          message: result.finished ? `\u8FD0\u884C\u5DF2\u7ED3\u675F\uFF1A${run.status}` : "\u7B49\u5F85\u8D85\u65F6\uFF0C\u8FD0\u884C\u4ECD\u5728\u8FDB\u884C\uFF0C\u53EF\u7EE7\u7EED\u7B49\u5F85"
        };
      }
    }),
    defineTool({
      name: "touchstone_heal_proposals",
      description: "\u5217\u51FA\u5F53\u524D\u6240\u6709\u5F85\u542F\u7528\u7248\u672C\uFF08\u6765\u81EA\u804A\u5929\u4FEE\u6539\u3001\u81EA\u6108\u5EFA\u8BAE\u3001Git \u5F71\u54CD\u8C03\u6574\u3001\u624B\u5DE5\u7F16\u8F91\uFF09\uFF0C\u542B\u6765\u6E90\u4E0E\u8BF4\u660E\u3002",
      properties: { bizline_id: str("\u53EF\u9009\uFF1A\u53EA\u770B\u67D0\u6761\u4E1A\u52A1\u7EBF") },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const metas = args.bizline_id ? [await getBizline(ws, String(args.bizline_id))] : await listBizlines(ws);
        const proposals = [];
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id);
          const active = versions.find((v) => v.version === meta.activeVersion);
          for (const version of versions.filter((v) => v.status === "proposed")) {
            const diff = active ? diffSteps(active.steps, version.steps) : null;
            proposals.push({
              bizlineId: meta.id,
              bizlineName: meta.name,
              version: version.version,
              source: version.source,
              note: version.note,
              createdAt: version.createdAt,
              analysis: version.analysis ?? null,
              diff,
              diffSummary: diff ? summarizeDiff(diff) : ""
            });
          }
        }
        return { ok: true, count: proposals.length, proposals };
      }
    }),
    defineTool({
      name: "touchstone_git_sync",
      description: "\u5BF9\u6BD4\u4E0A\u6B21 Git \u540C\u6B65\u70B9\u4E4B\u540E\u7684\u63D0\u4EA4\uFF0C\u7531 dsh \u4F1A\u8BDD\u5206\u6790\u53D7\u5F71\u54CD\u4E1A\u52A1\u7EBF\uFF0C\u6807\u8BB0\u201C\u6709\u7248\u672C\u6539\u52A8/\u5F85\u91CD\u6D4B\u201D\uFF0C\u5FC5\u8981\u65F6\u751F\u6210\u5F85\u542F\u7528\u7248\u672C\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const preferred = exec.agent?.model?.current?.();
        const result = await syncGit(ctx, ws, { modelSelection: preferred, signal: exec.signal });
        return result;
      }
    }),
    defineTool({
      name: "touchstone_config_summary",
      description: "\u67E5\u770B\u5F53\u524D\u5DE5\u4F5C\u533A\u9879\u76EE\u914D\u7F6E\u6982\u89C8\uFF08\u542F\u7528\u88AB\u6D4B\u5730\u5740\u3001\u8D26\u53F7\u3001\u7D20\u6750\u3001\u83DC\u5355\u540C\u6B65\u72B6\u6001\u3001\u89C4\u5219\u6570\uFF09\u53CA\u8FD0\u884C\u5C31\u7EEA\u60C5\u51B5\uFF1B\u4E0D\u8FD4\u56DE\u5BC6\u7801\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const [config, readiness] = await Promise.all([configOverview(ws), checkRunReadiness(ws)]);
        return { ok: true, workspaceDir: ws, config, readiness };
      }
    }),
    defineTool({
      name: "touchstone_environment_list",
      description: "\u5217\u51FA\u9879\u76EE\u914D\u7F6E\u4E2D\u7684\u88AB\u6D4B\u5730\u5740\uFF08PC/H5 \u7AD9\u70B9\uFF09\uFF0C\u542B\u542F\u7528\u72B6\u6001\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        return { ok: true, items: await listEnvironments(ws) };
      }
    }),
    defineTool({
      name: "touchstone_account_list",
      description: "\u5217\u51FA\u6D4B\u8BD5\u8D26\u53F7\u672C\uFF08\u4EC5\u89D2\u8272\u3001\u7528\u6237\u540D\u3001\u5907\u6CE8\u3001\u542F\u7528\u72B6\u6001\u4E0E\u662F\u5426\u5DF2\u8BBE\u7F6E\u5BC6\u7801\uFF1B\u4E0D\u8FD4\u56DE\u5BC6\u7801\uFF09\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        return { ok: true, items: await listAccounts(ws) };
      }
    }),
    defineTool({
      name: "touchstone_material_list",
      description: "\u5217\u51FA\u6D4B\u8BD5\u7D20\u6750\u5E93\uFF08\u7D20\u6750 id\u3001\u540D\u79F0\u3001\u7528\u9014\u3001\u6587\u4EF6\u540D\u3001\u5927\u5C0F\u7B49\u5143\u6570\u636E\uFF09\u3002",
      properties: { keyword: str("\u53EF\u9009\u5173\u952E\u8BCD\uFF08\u5339\u914D\u540D\u79F0/\u7528\u9014/\u6587\u4EF6\u540D\uFF09") },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const items = await listMaterials(ws, { keyword: args.keyword || "" });
        return { ok: true, count: items.length, items };
      }
    }),
    defineTool({
      name: "touchstone_menu_list",
      description: "\u67E5\u8BE2\u5DF2\u540C\u6B65\u7684\u9879\u76EE\u83DC\u5355\u9875\u4E0E\u83DC\u5355\u540C\u6B65\u72B6\u6001\uFF08\u652F\u6301\u5173\u952E\u8BCD\uFF09\u3002",
      properties: { keyword: str("\u53EF\u9009\u5173\u952E\u8BCD\uFF08\u83DC\u5355\u94FE/\u540D\u79F0/\u8DEF\u7531/\u7EC4\u4EF6\uFF09"), page: int("\u9875\u7801\uFF0C\u9ED8\u8BA4 1") },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        return { ok: true, ...await listMenus(ws, { keyword: args.keyword || "", page: args.page || 1, pageSize: 50 }) };
      }
    }),
    defineTool({
      name: "touchstone_rule_list",
      description: "\u5217\u51FA\u9879\u76EE\u89C4\u5219\u5E93\uFF08always_on \u4E0E\u5173\u952E\u8BCD\u89E6\u53D1\u89C4\u5219\u53CA\u4FEE\u8BA2\u5386\u53F2\uFF09\u3002",
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        const data = await listRules(ws);
        return { ok: true, count: data.items.length, items: data.items, revisions: data.revisions };
      }
    }),
    defineTool({
      name: "touchstone_run_actions",
      description: `\u7528\u56FA\u5B9A\u52A8\u4F5C\u6E05\u5355\uFF08DSL\uFF09\u6267\u884C\u6D4F\u89C8\u5668\u64CD\u4F5C\u4E0E\u65AD\u8A00\uFF0C\u6210\u529F\u540E\u4F1A\u6309\u4E1A\u52A1\u7EBF/\u7248\u672C/\u6B65\u9AA4\u7F13\u5B58\u52A8\u4F5C\u811A\u672C\uFF0C\u540E\u7EED\u8FD0\u884C\u53EF\u76F4\u63A5\u56DE\u653E\u3002\u4F18\u5148\u7528\u5B83\u4EE3\u66FF\u81EA\u7531\u7F16\u5199 Playwright \u4EE3\u7801\u3002
${ACTION_DSL_HELP}`,
      properties: {
        actions: {
          type: "array",
          description: `\u6309\u987A\u5E8F\u6267\u884C\u7684\u52A8\u4F5C\u6E05\u5355\uFF1B${ACTION_DSL_HELP}`,
          items: { type: "object", additionalProperties: true }
        },
        summary: str("\u4E00\u53E5\u8BDD\u8BF4\u660E\u672C\u811A\u672C\u505A\u4EC0\u4E48\uFF08\u53EF\u9009\uFF09"),
        storage_state: str("\u5DF2\u4FDD\u5B58\u7684\u767B\u5F55\u6001\u6587\u4EF6\uFF0C\u76F8\u5BF9\u5DE5\u4F5C\u76EE\u5F55\u7684\u8DEF\u5F84\uFF08\u5982 tests/reports/.auth/state.json\uFF1B\u53EF\u9009\uFF09"),
        base_url: str("\u7AD9\u70B9\u57FA\u7840\u5730\u5740\uFF08\u53EF\u9009\uFF0C\u9ED8\u8BA4\u53D6\u9879\u76EE\u542F\u7528\u73AF\u5883\u5730\u5740\uFF09"),
        headless: { type: "boolean", description: "\u662F\u5426\u65E0\u5934\u8FD0\u884C\u6D4F\u89C8\u5668\uFF08\u9ED8\u8BA4 true\uFF09" }
      },
      required: ["actions"],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent);
        let actions;
        try {
          actions = normalizeActions(args.actions, null);
        } catch (error) {
          return { ok: false, error: String(error?.message ?? error), evidence: [] };
        }
        let baseURL = args.base_url || void 0;
        if (!baseURL) {
          try {
            const env = selectActiveEnvironment(await listEnvironments(ws));
            if (env?.baseUrl) baseURL = String(env.baseUrl).replace(/\/+$/, "");
          } catch {
          }
        }
        const options = {
          ...args.storage_state ? { storageState: String(args.storage_state) } : {},
          ...baseURL ? { baseURL } : {},
          headless: args.headless !== false
        };
        try {
          const result = await runActionScript({ workspaceDir: ws, actions, options, signal: exec.signal });
          const sessionId = exec.agent?.id;
          const captured = sessionId ? capturePendingActionScript(sessionId, {
            actions,
            options,
            summary: String(args.summary || result.summary || "").trim(),
            result
          }) : false;
          return {
            ok: true,
            passed: true,
            summary: result.summary,
            evidence: result.evidence,
            actionCount: result.actionCount,
            checkCount: result.checkCount,
            durationMs: result.durationMs,
            finalUrl: result.finalUrl,
            cacheCandidate: captured,
            message: `\u52A8\u4F5C\u811A\u672C\u4E00\u6B21\u6267\u884C\u901A\u8FC7\uFF1A${result.actionCount} \u4E2A\u52A8\u4F5C\uFF08${result.checkCount} \u4E2A\u6821\u9A8C\uFF09\uFF0C\u8017\u65F6 ${result.durationMs}ms`
          };
        } catch (error) {
          return {
            ok: false,
            passed: false,
            error: String(error?.message ?? error),
            failedAction: error?.actionIndex ?? null,
            evidence: error?.evidence || []
          };
        }
      }
    })
  ];
  for (const tool of list) tools.register(tool);
}

// src/api.js
import { readFile as readFile3 } from "node:fs/promises";
import { join as join6 } from "node:path";

// src/menu-sync.js
var syncing = /* @__PURE__ */ new Map();
function isMenuSyncing(ws) {
  return syncing.has(ws);
}
function joinMenuPath(parent, child) {
  let c = String(child || "").trim();
  if (!c) return parent ? normalizeRoutePath(parent) : "/";
  if (/^https?:\/\//i.test(c)) return c;
  if (c.startsWith("#/")) c = c.slice(1);
  if (c.startsWith("/")) return normalizeRoutePath(c);
  const base = parent ? normalizeRoutePath(parent) : "/";
  return normalizeRoutePath(`${base.replace(/\/+$/, "")}/${c}`);
}
function flattenRouters(routers) {
  const out = [];
  const walk = (nodes, parentPath, parentTitles) => {
    if (!Array.isArray(nodes)) return;
    for (const node of nodes) {
      if (!node || typeof node !== "object") continue;
      const meta = node.meta && typeof node.meta === "object" ? node.meta : {};
      const title = String(meta.title || node.title || node.name || "").trim();
      const rawPath = String(node.path || "").trim();
      const comp = String(node.component || "").trim();
      const hidden = Boolean(node.hidden);
      const fullPath = joinMenuPath(parentPath, rawPath);
      const children = Array.isArray(node.children) ? node.children : [];
      const titles = [...parentTitles, ...title ? [title] : []];
      const compL = comp.toLowerCase();
      const isContainer = !comp || ["layout", "parentview", "innerlink"].includes(compL);
      const isExternal = /^https?:\/\//i.test(rawPath) || compL === "innerlink";
      if (!isContainer && !isExternal && title && fullPath) {
        const route = normalizeRoutePath(fullPath);
        if (route && !/^https?:\/\//i.test(route)) {
          out.push({ name: title.slice(0, 200), routePath: route.slice(0, 500), component: comp.slice(0, 300), menuChain: titles.join(" / ").slice(0, 500), isHidden: hidden });
        }
      }
      if (children.length) walk(children, fullPath, titles);
    }
  };
  walk(routers, "", []);
  return dedupSort(out);
}
function flattenMenuList(items) {
  if (!Array.isArray(items)) return [];
  const nodes = /* @__PURE__ */ new Map();
  const ordered = [];
  items.forEach((item, idx) => {
    if (!item || typeof item !== "object") return;
    if (String(item.menuType || "").trim().toUpperCase() === "F") return;
    const key = item.menuId !== void 0 && item.menuId !== null && item.menuId !== "" ? String(item.menuId) : `__idx_${idx}`;
    nodes.set(key, item);
    ordered.push({ key, node: item });
  });
  const children = /* @__PURE__ */ new Map();
  const roots = [];
  for (const entry of ordered) {
    const parent = entry.node.parentId;
    const pkey = parent !== void 0 && parent !== null && parent !== 0 && parent !== "0" && parent !== "" ? String(parent) : "";
    if (pkey && nodes.has(pkey)) {
      if (!children.has(pkey)) children.set(pkey, []);
      children.get(pkey).push(entry);
    } else roots.push(entry);
  }
  const orderKey = (entry) => {
    const node = entry.node || {};
    return [Number(node.orderNum || 0) || 0, Number(node.menuId || 0) || 0];
  };
  const out = [];
  const walk = (entries, parentPath, parentTitles) => {
    for (const entry of [...entries].sort((a, b) => {
      const [oa, ia] = orderKey(a);
      const [ob, ib] = orderKey(b);
      return oa - ob || ia - ib;
    })) {
      const node = entry.node;
      const title = String(node.menuName || node.name || "").trim();
      const rawPath = String(node.path || "").trim();
      const comp = String(node.component || "").trim();
      const mtype = String(node.menuType || "").trim().toUpperCase();
      const visible = String(node.visible !== void 0 && node.visible !== null ? node.visible : "0").trim();
      const hidden = visible === "1" || Boolean(node.hidden);
      const fullPath = joinMenuPath(parentPath, rawPath);
      const titles = [...parentTitles, ...title ? [title] : []];
      const compL = comp.toLowerCase();
      const isContainer = mtype === "M" || !comp || ["layout", "parentview", "innerlink"].includes(compL);
      const isExternal = /^https?:\/\//i.test(rawPath) || String(node.isFrame || "") === "0";
      if (!isContainer && !isExternal && title && fullPath) {
        const route = normalizeRoutePath(fullPath);
        if (route && !/^https?:\/\//i.test(route)) {
          out.push({ name: title.slice(0, 200), routePath: route.slice(0, 500), component: comp.slice(0, 300), menuChain: titles.join(" / ").slice(0, 500), isHidden: hidden });
        }
      }
      const kids = children.get(entry.key) || [];
      if (kids.length) walk(kids, fullPath, titles);
    }
  };
  walk(roots, "", []);
  return dedupSort(out);
}
function dedupSort(items) {
  const seen = /* @__PURE__ */ new Set();
  const dedup = [];
  for (const item of items) {
    const key = `${item.routePath}||${item.name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    dedup.push({ ...item, sortOrder: dedup.length });
  }
  return dedup;
}
function parseMenuPayload(payload) {
  let items = payload;
  if (!Array.isArray(items) && items && typeof items === "object") {
    const code = items.code;
    if (code !== void 0 && code !== null && !["200", "0"].includes(String(code))) {
      throw new Error(`\u83DC\u5355\u63A5\u53E3\u8FD4\u56DE\u5931\u8D25\uFF1A${items.msg || items.message || code}`);
    }
    const data = items.data;
    if (Array.isArray(data)) items = data;
    else if (data && typeof data === "object") {
      items = ["routers", "menus", "items", "data"].map((k) => data[k]).find(Array.isArray) || [];
    } else items = [];
  }
  if (!Array.isArray(items)) return [];
  const isFlat = items.some((x) => x && typeof x === "object" && ("menuId" in x || "menuType" in x || "menuName" in x));
  return isFlat ? flattenMenuList(items) : flattenRouters(items);
}
function routeFromEntry(entry, baseUrl) {
  let e = String(entry || "").trim();
  if (!e) return { route: "", query: "" };
  if (/^https?:\/\//i.test(e)) {
    const base = String(baseUrl || "").replace(/\/+$/, "");
    if (base && e.startsWith(base)) e = e.slice(base.length);
    else {
      try {
        const u = new URL(e);
        e = u.pathname + (u.search ? u.search : "");
      } catch {
      }
    }
  }
  if (e.startsWith("#")) e = e.slice(1);
  let query = "";
  const q = e.indexOf("?");
  if (q >= 0) {
    query = e.slice(q + 1);
    e = e.slice(0, q);
  }
  if (!e.startsWith("/")) return { route: "", query: "" };
  if (!/^\/[A-Za-z0-9_\-/{}.]*$/.test(e)) return { route: "", query: "" };
  return { route: normalizeRoutePath(e), query };
}
async function collectStepRows(ws) {
  const rows = [];
  const metas = await listBizlines(ws);
  for (const meta of metas) {
    let version;
    try {
      version = await readVersion(ws, meta.id, meta.activeVersion);
    } catch {
      continue;
    }
    for (const step of version.steps || []) rows.push({ meta, version, step });
  }
  return rows;
}
function stepPagePath(step) {
  return String(step.page_path || step.data_meta?.page_path || "").trim();
}
async function fetchMenuPayload(env, apiPath, auth) {
  let url;
  if (/^https?:\/\//i.test(apiPath)) url = apiPath;
  else {
    try {
      url = new URL(apiPath.startsWith("/") ? apiPath : `/${apiPath}`, env.baseUrl).href;
    } catch {
      throw new Error(`\u83DC\u5355\u63A5\u53E3\u8DEF\u5F84\u65E0\u6548\uFF1A${apiPath}`);
    }
  }
  const headers = { Accept: "application/json" };
  if (auth.token) headers.Authorization = `Bearer ${auth.token}`;
  if (auth.cookieHeader) headers.Cookie = auth.cookieHeader;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3e4);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    const text = await res.text();
    if (!res.ok) throw new Error(`\u83DC\u5355\u63A5\u53E3 HTTP ${res.status}\uFF1A${text.slice(0, 200)}`);
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error(`\u83DC\u5355\u63A5\u53E3\u8FD4\u56DE\u975E JSON\uFF1A${text.slice(0, 200)}`);
    }
    return parseMenuPayload(payload);
  } finally {
    clearTimeout(timer);
  }
}
async function loginAndGetAuth(ctx, ws, modelSelection, { env, account, apiPath }) {
  const handle = await createRunSession(ctx, ws, modelSelection);
  try {
    const prompt = buildMenuLoginPrompt({ env, account, apiPath, workspaceDir: ws });
    const { reply } = await runAgentTurn(ctx, handle.agent, prompt);
    const parsed = extractJson(reply);
    if (!parsed || typeof parsed !== "object") throw new Error(`dsh \u767B\u5F55\u4F1A\u8BDD\u672A\u8FD4\u56DE\u53EF\u89E3\u6790 JSON\uFF1A${String(reply || "").slice(0, 300)}`);
    const token = String(parsed.token || parsed.accessToken || parsed.access_token || "").trim();
    const cookieHeader = String(parsed.cookieHeader || parsed.cookie || parsed.cookies || "").trim();
    if (!token && !cookieHeader) throw new Error("dsh \u767B\u5F55\u4F1A\u8BDD\u672A\u8FD4\u56DE token \u6216 Cookies");
    return { token, cookieHeader };
  } finally {
    try {
      await handle.dispose();
    } catch {
    }
  }
}
async function runAiMatching(ctx, ws, modelSelection, pages, rows) {
  const menuRoutes = new Set(pages.map((p) => p.routePath));
  const catalog = pages.map((p) => `- ${p.menuChain || p.name || ""} => ${p.routePath}`).join("\n");
  const chunks = [];
  for (let i = 0; i < rows.length; i += 20) chunks.push(rows.slice(i, i + 20));
  const matches = [];
  let failed = 0;
  for (const chunk of chunks) {
    const allowed = /* @__PURE__ */ new Map();
    const steps = chunk.map(({ meta, step }) => {
      const key = `${meta.id}|${step.id}`;
      allowed.set(key, { meta, step });
      return {
        id: key,
        lineCode: meta.code || "",
        lineName: meta.name || "",
        title: String(step.title || "").slice(0, 120),
        menuName: String(step.menu_name || "").slice(0, 100),
        entryName: String(step.entry_name || "").slice(0, 120),
        description: String(step.description || "").slice(0, 400)
      };
    });
    const prompt = buildMenuMatchPrompt({ catalog, steps });
    try {
      const { reply } = await runAnalysisPrompt(ctx, { workspaceDir: ws, prompt, modelSelection });
      const parsed = extractJson(reply);
      let list = parsed;
      if (parsed && !Array.isArray(parsed)) list = parsed.matches || parsed.items || parsed.data;
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (!item || typeof item !== "object") continue;
        const id = String(item.step_id ?? item.stepId ?? item.id ?? "").trim();
        const route = normalizeRoutePath(item.route_path ?? item.routePath ?? item.route ?? item.path ?? "");
        const hit = allowed.get(id);
        if (!hit || !route || !menuRoutes.has(route)) continue;
        matches.push({ bizlineId: hit.meta.id, stepId: hit.step.id, routePath: route, source: "ai" });
      }
    } catch {
      failed += 1;
    }
  }
  return { matches, failed, note: failed ? `AI \u5339\u914D\u6709 ${failed} \u6279\u5931\u8D25\uFF0C\u5DF2\u5B8C\u6210\u5176\u4F59\u6279\u6B21` : "" };
}
async function runMenuSync(ctx, ws, options = {}) {
  try {
    await updateMenusSync(ws, {
      status: "syncing",
      stage: "\u767B\u5F55\u88AB\u6D4B\u7CFB\u7EDF\u5E76\u83B7\u53D6 token",
      message: "",
      startedAt: (/* @__PURE__ */ new Date()).toISOString(),
      syncedAt: null,
      sourceAccount: "",
      menuCount: 0,
      matchedRule: 0,
      matchedAi: 0,
      unmatched: 0,
      totalSteps: 0,
      boundSteps: 0
    });
    const envItems = await listEnvironments(ws);
    const env = selectActiveEnvironment(envItems);
    if (!env) throw new Error("\u8BF7\u5148\u5728\u300C\u9879\u76EE\u914D\u7F6E \u2192 \u88AB\u6D4B\u5730\u5740\u300D\u4E2D\u914D\u7F6E\u5E76\u542F\u7528\u4E00\u4E2A\u5E26\u5730\u5740\u7684\u73AF\u5883");
    const accounts = await activeAccountsWithSecrets(ws);
    const account = options.accountId ? accounts.find((a) => a.id === options.accountId) : accounts[0];
    if (!account) throw new Error("\u8BF7\u5148\u5728\u300C\u9879\u76EE\u914D\u7F6E \u2192 \u6D4B\u8BD5\u8D26\u53F7\u672C\u300D\u4E2D\u914D\u7F6E\u542F\u7528\u7684\u6D4B\u8BD5\u8D26\u53F7");
    if (!account.password) throw new Error(`\u6D4B\u8BD5\u8D26\u53F7\u300C${account.username}\u300D\u672A\u8BBE\u7F6E\u5BC6\u7801\uFF0C\u8BF7\u5230\u914D\u7F6E\u4E2D\u5FC3\u586B\u5199`);
    const menus = await readMenus(ws);
    const apiPath = String(options.apiPath || menus.apiPath || "/prod-api/system/menu/list").trim() || "/prod-api/system/menu/list";
    if (!apiPath.startsWith("/") && !/^https?:\/\//i.test(apiPath)) throw new Error("\u83DC\u5355\u63A5\u53E3\u8DEF\u5F84\u5FC5\u987B\u4EE5 / \u6216 http(s):// \u5F00\u5934");
    const base = new URL(env.baseUrl);
    if (base.protocol === "http:" || base.protocol === "https:") base.hash = "";
    const modelSelection = resolveModelSelection(ctx, options.modelSelection);
    if (!modelSelection) throw new Error("\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF0C\u65E0\u6CD5\u542F\u52A8 dsh \u767B\u5F55\u4F1A\u8BDD\u8FDB\u884C\u83DC\u5355\u540C\u6B65");
    const auth = await loginAndGetAuth(ctx, ws, modelSelection, { env, account, apiPath });
    await updateMenusSync(ws, { stage: "\u6293\u53D6\u83DC\u5355\u63A5\u53E3", sourceAccount: account.username, apiPath });
    const pages = await fetchMenuPayload(env, apiPath, auth);
    if (!pages.length) throw new Error("\u83DC\u5355\u63A5\u53E3\u672A\u8FD4\u56DE\u4EFB\u4F55\u9875\u9762\u83DC\u5355");
    const items = pages.map((p, idx) => ({
      id: `menu_${String(idx + 1).padStart(4, "0")}`,
      name: p.name,
      routePath: p.routePath,
      component: p.component,
      menuChain: p.menuChain,
      isHidden: Boolean(p.isHidden),
      sortOrder: p.sortOrder ?? idx
    }));
    const latest = await readMenus(ws);
    latest.apiPath = apiPath;
    latest.items = items;
    await writeMenus(ws, latest);
    await updateMenusSync(ws, { stage: "\u89C4\u5219\u5339\u914D\u6B65\u9AA4", menuCount: items.length });
    const rows = await collectStepRows(ws);
    const unbound = rows.filter((r) => !stepPagePath(r.step));
    const menuRoutes = new Set(items.map((p) => p.routePath));
    const ruleMatches = [];
    const matchedKeys = /* @__PURE__ */ new Set();
    for (const { meta, step } of unbound) {
      const { route, query } = routeFromEntry(step.entry_name || "", env.baseUrl);
      if (route && menuRoutes.has(route)) {
        const path = route + (query ? `?${query}` : "");
        ruleMatches.push({ bizlineId: meta.id, stepId: step.id, routePath: path, source: "rule" });
        matchedKeys.add(`${meta.id}|${step.id}`);
      }
    }
    const remaining = unbound.filter((r) => !matchedKeys.has(`${r.meta.id}|${r.step.id}`));
    let aiMatches = [];
    let aiNote = "";
    if (remaining.length) {
      await updateMenusSync(ws, { stage: "AI \u5339\u914D\u6B65\u9AA4", matchedRule: ruleMatches.length });
      const aiResult = await runAiMatching(ctx, ws, modelSelection, items, remaining);
      aiMatches = aiResult.matches;
      aiNote = aiResult.note;
    }
    const allMatches = [...ruleMatches, ...aiMatches];
    const byLine = /* @__PURE__ */ new Map();
    for (const m of allMatches) {
      if (!byLine.has(m.bizlineId)) byLine.set(m.bizlineId, []);
      byLine.get(m.bizlineId).push(m);
    }
    const appliedItems = [];
    for (const [bizlineId, list] of byLine) {
      const meta = await getBizline(ws, bizlineId);
      const version = await readVersion(ws, bizlineId, meta.activeVersion);
      let changed = false;
      const matchMap = new Map(list.map((m) => [m.stepId, m]));
      for (const step of version.steps || []) {
        const m = matchMap.get(step.id);
        if (!m || stepPagePath(step)) continue;
        step.page_path = m.routePath;
        changed = true;
        appliedItems.push({ bizlineId, stepId: step.id, routePath: m.routePath, source: m.source });
      }
      if (changed) await writeJsonAtomic(versionFile(ws, bizlineId, version.version), version);
    }
    const stats = await computeMenuStats(ws, items);
    const finished = (/* @__PURE__ */ new Date()).toISOString();
    const message = aiNote || `\u5DF2\u5339\u914D ${appliedItems.length} \u4E2A\u6B65\u9AA4\u9875\u9762\u5730\u5740`;
    const updated = await updateMenusSync(ws, {
      status: "done",
      stage: "\u5B8C\u6210",
      message,
      syncedAt: finished,
      menuCount: items.length,
      matchedRule: ruleMatches.length,
      matchedAi: aiMatches.length,
      unmatched: stats.unboundSteps,
      totalSteps: stats.totalSteps,
      boundSteps: stats.boundSteps
    });
    const appliedLog = [...updated.appliedLog || [], {
      at: finished,
      envId: env.id,
      envName: env.name,
      accountUsername: account.username,
      apiPath,
      menuCount: items.length,
      matchedRule: ruleMatches.length,
      matchedAi: aiMatches.length,
      applied: appliedItems.length,
      items: appliedItems
    }].slice(-20);
    updated.appliedLog = appliedLog;
    await writeMenus(ws, updated);
    return { ok: true, sync: updated.sync, applied: appliedItems.length, items: appliedItems, summary: stats };
  } catch (error) {
    const message = String(error?.message ?? error);
    await updateMenusSync(ws, { status: "failed", stage: "\u5931\u8D25", message }).catch(() => {
    });
    return { ok: false, error: message, sync: (await readMenus(ws).catch(() => null))?.sync };
  }
}
async function startMenuSync(ctx, ws, options = {}) {
  if (syncing.has(ws)) throw new StoreError("\u83DC\u5355\u540C\u6B65\u6B63\u5728\u8FDB\u884C\u4E2D\uFF0C\u8BF7\u7A0D\u5019", "RUN_BUSY");
  const updated = await updateMenusSync(ws, {
    status: "syncing",
    stage: "\u51C6\u5907\u540C\u6B65",
    message: "",
    startedAt: (/* @__PURE__ */ new Date()).toISOString(),
    syncedAt: null,
    menuCount: 0,
    matchedRule: 0,
    matchedAi: 0,
    unmatched: 0,
    totalSteps: 0,
    boundSteps: 0
  });
  const task = (async () => {
    try {
      return await runMenuSync(ctx, ws, options);
    } finally {
      syncing.delete(ws);
    }
  })();
  syncing.set(ws, task);
  void task.catch(() => {
  });
  return { sync: updated.sync };
}

// src/api.js
var lastAutoGit = /* @__PURE__ */ new Map();
function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
function fail(error) {
  const code = error?.code || "INTERNAL";
  const statusMap = {
    NOT_FOUND: 404,
    VERSION_CONFLICT: 409,
    RUN_BUSY: 409,
    INVALID: 400,
    NO_MODEL: 400,
    NOT_GIT: 400,
    ANALYSIS_FAILED: 502,
    ANALYSIS_INVALID: 502
  };
  const status = statusMap[code] ?? 500;
  return json({ ok: false, error: { code, message: String(error?.message ?? error), details: error?.details } }, status);
}
async function body(request) {
  if (request.method === "GET" || request.method === "HEAD") return {};
  try {
    return await request.json();
  } catch {
    return {};
  }
}
function registryOf(ctx) {
  const reg = ctx.get("workspaceRegistry");
  if (!reg) throw new StoreError("dsh \u5DE5\u4F5C\u533A\u670D\u52A1\u4E0D\u53EF\u7528", "INTERNAL");
  return reg;
}
function listWorkspaces(ctx) {
  const reg = registryOf(ctx);
  return reg.list().map((ws) => ({
    workspaceId: ws.id,
    title: ws.title || ws.id,
    path: reg.environments.mainDirectory(ws.defaultEnvironmentId)
  }));
}
function resolveWorkspace(ctx, workspaceId) {
  const reg = registryOf(ctx);
  if (workspaceId) {
    const ws = reg.get(workspaceId);
    if (!ws) throw new StoreError(`\u5DE5\u4F5C\u533A\u4E0D\u5B58\u5728\uFF1A${workspaceId}`, "NOT_FOUND");
    return { workspaceId: ws.id, title: ws.title || ws.id, path: reg.environments.mainDirectory(ws.defaultEnvironmentId) };
  }
  const first = reg.list()[0];
  if (!first) throw new StoreError("\u5C1A\u672A\u521B\u5EFA\u4EFB\u4F55\u5DE5\u4F5C\u533A\uFF0C\u8BF7\u5148\u5728 dsh \u4E2D\u9009\u62E9\u6216\u6DFB\u52A0\u5DE5\u4F5C\u533A", "NOT_FOUND");
  return { workspaceId: first.id, title: first.title || first.id, path: reg.environments.mainDirectory(first.defaultEnvironmentId) };
}
function versionBrief(version) {
  return {
    version: version.version,
    status: version.status,
    source: version.source,
    note: version.note,
    baseVersion: version.baseVersion,
    createdAt: version.createdAt,
    analysis: version.analysis ?? null
  };
}
async function buildProposals(ws, metas) {
  const proposals = [];
  for (const meta of metas) {
    const versions = await listVersions(ws, meta.id);
    const active = versions.find((v) => v.version === meta.activeVersion);
    for (const version of versions.filter((v) => v.status === "proposed")) {
      const diff = active ? diffSteps(active.steps, version.steps) : null;
      proposals.push({
        bizlineId: meta.id,
        bizlineName: meta.name,
        domain: meta.domain,
        version: version.version,
        source: version.source,
        note: version.note,
        createdAt: version.createdAt,
        analysis: version.analysis ?? null,
        diff,
        diffSummary: diff ? summarizeDiff(diff) : ""
      });
    }
  }
  return proposals;
}
async function handleOverview(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
  const ws = wsInfo.path;
  const project = await getProject(ws);
  const metas = await listBizlines(ws);
  const allRuns = await listRuns(ws);
  const runStats = /* @__PURE__ */ new Map();
  const latestRunByLine = /* @__PURE__ */ new Map();
  for (const run of allRuns) {
    if (!latestRunByLine.has(run.bizlineId)) latestRunByLine.set(run.bizlineId, run);
    if (run.status === "cancelled") continue;
    const stat = runStats.get(run.bizlineId) || { testCount: 0, passed: 0 };
    stat.testCount += 1;
    if (run.status === "passed") stat.passed += 1;
    runStats.set(run.bizlineId, stat);
  }
  const bizlines = [];
  for (const meta of metas) {
    const versions = await listVersions(ws, meta.id);
    const active = versions.find((v) => v.version === meta.activeVersion);
    const stats = runStats.get(meta.id);
    const testCount = stats?.testCount ?? 0;
    const stepCount = active?.steps?.length ?? 0;
    const latestRun = latestRunByLine.get(meta.id);
    let doneSteps = 0;
    if (latestRun) {
      doneSteps = (latestRun.steps || []).filter((s) => s.status === "passed" || s.status === "failed" || s.status === "skipped").length;
      if (latestRun.status === "passed" && doneSteps === 0) doneSteps = stepCount;
      doneSteps = stepCount ? Math.min(doneSteps, stepCount) : 0;
    }
    bizlines.push({
      id: meta.id,
      code: meta.code || "",
      name: meta.name,
      domain: meta.domain,
      domainCode: meta.domainCode || "",
      description: meta.description,
      enabled: meta.enabled !== false,
      sortOrder: meta.sortOrder ?? 0,
      prerequisites: meta.prerequisites || [],
      activeVersion: meta.activeVersion,
      latestVersion: meta.latestVersion,
      stepCount,
      doneSteps,
      proposedCount: versions.filter((v) => v.status === "proposed").length,
      testCount,
      successRate: testCount > 0 ? Number((stats.passed / testCount).toFixed(4)) : 0,
      impacted: meta.impacted,
      lastRun: meta.lastRun,
      updatedAt: meta.updatedAt
    });
  }
  const proposals = await buildProposals(ws, metas);
  const activeId = activeRunId(ws);
  let activeRun = null;
  if (activeId) {
    try {
      activeRun = await readRun(ws, activeId);
    } catch {
      activeRun = null;
    }
  }
  const git2 = await getGitStatus(ctx, ws);
  const modelSelection = resolveModelSelection(ctx);
  let autoSyncing = git2.syncing;
  if (git2.isGit && git2.pending && !git2.syncing && modelSelection) {
    const last = lastAutoGit.get(ws) ?? 0;
    if (Date.now() - last > 3e4) {
      lastAutoGit.set(ws, Date.now());
      triggerGitSync(ctx, ws, { modelSelection, wait: false });
      autoSyncing = true;
    }
  }
  let config = null;
  let runReady = null;
  try {
    config = await configOverview(ws);
    runReady = await checkRunReadiness(ws);
  } catch {
  }
  const recentRuns = allRuns.slice(0, 8).map((r) => ({
    id: r.id,
    bizlineId: r.bizlineId,
    bizlineName: r.bizlineName,
    version: r.version,
    status: r.status,
    startedAt: r.startedAt,
    finishedAt: r.finishedAt,
    summary: r.summary,
    healStatus: r.heal?.status ?? null,
    healProposalVersion: r.heal?.proposalVersion ?? null
  }));
  return json({
    ok: true,
    workspace: wsInfo,
    modelAvailable: Boolean(modelSelection),
    projectSettings: project.settings,
    config,
    runReady,
    bizlines,
    proposals,
    activeRun: activeRun ? {
      id: activeRun.id,
      bizlineId: activeRun.bizlineId,
      bizlineName: activeRun.bizlineName,
      version: activeRun.version,
      status: activeRun.status,
      startedAt: activeRun.startedAt,
      currentStepIndex: activeRun.currentStepIndex,
      steps: activeRun.steps.map((s) => ({ stepId: s.stepId, title: s.title, status: s.status }))
    } : null,
    git: { ...git2, syncing: autoSyncing },
    recentRuns
  });
}
async function handleBizlineDetail(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
  const ws = wsInfo.path;
  const id = url.searchParams.get("id");
  if (!id) throw new StoreError("\u7F3A\u5C11\u4E1A\u52A1\u7EBF id");
  const meta = await getBizline(ws, id);
  const versions = await listVersions(ws, meta.id);
  const activeVersion = versions.find((v) => v.version === meta.activeVersion) ?? null;
  const latestVersion = versions.find((v) => v.version === meta.latestVersion) ?? null;
  const runs = (await listRuns(ws, meta.id)).slice(0, 20).map((r) => ({
    id: r.id,
    version: r.version,
    status: r.status,
    startedAt: r.startedAt,
    finishedAt: r.finishedAt,
    summary: r.summary,
    healStatus: r.heal?.status ?? null,
    healProposalVersion: r.heal?.proposalVersion ?? null
  }));
  return json({
    ok: true,
    workspace: wsInfo,
    bizline: meta,
    activeVersionData: activeVersion,
    latestVersionData: latestVersion,
    versions: versions.map(versionBrief),
    runs
  });
}
async function handleVersionDetail(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
  const ws = wsInfo.path;
  const bizlineId = url.searchParams.get("bizlineId");
  const versionNum = Number(url.searchParams.get("version"));
  if (!bizlineId || !Number.isInteger(versionNum)) throw new StoreError("\u7F3A\u5C11 bizlineId \u6216 version");
  const meta = await getBizline(ws, bizlineId);
  const version = await readVersion(ws, bizlineId, versionNum);
  let diff = null;
  if (version.version !== meta.activeVersion) {
    try {
      const active = await readVersion(ws, bizlineId, meta.activeVersion);
      diff = diffSteps(active.steps, version.steps);
    } catch {
      diff = null;
    }
  }
  return json({ ok: true, bizline: meta, version, diff, diffSummary: diff ? summarizeDiff(diff) : "" });
}
var routes = [
  ["/api/touchstone/workspaces", ["GET"], async (ctx) => json({ ok: true, workspaces: listWorkspaces(ctx), modelAvailable: Boolean(resolveModelSelection(ctx)) })],
  ["/api/touchstone/overview", ["GET"], async (ctx, request, url) => handleOverview(ctx, url)],
  ["/api/touchstone/bizline", ["GET"], async (ctx, request, url) => handleBizlineDetail(ctx, url)],
  ["/api/touchstone/version", ["GET"], async (ctx, request, url) => handleVersionDetail(ctx, url)],
  ["/api/touchstone/runs", ["GET"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const bizlineId = url.searchParams.get("bizlineId") || void 0;
    const runs = await listRuns(wsInfo.path, bizlineId);
    return json({
      ok: true,
      runs: runs.slice(0, 60).map((r) => ({
        id: r.id,
        bizlineId: r.bizlineId,
        bizlineName: r.bizlineName,
        domain: r.domain,
        version: r.version,
        status: r.status,
        startedAt: r.startedAt,
        finishedAt: r.finishedAt,
        summary: r.summary,
        steps: r.steps.map((s) => ({ stepId: s.stepId, title: s.title, status: s.status })),
        heal: r.heal,
        reportPath: r.reportPath
      }))
    });
  }],
  ["/api/touchstone/run", ["GET"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const run = await readRun(wsInfo.path, url.searchParams.get("id"));
    return json({ ok: true, run });
  }],
  ["/api/touchstone/run/report", ["GET", "HEAD"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const runId = url.searchParams.get("id");
    const run = await readRun(wsInfo.path, runId);
    const html = await readFile3(join6(runDir(wsInfo.path, runId), "report.html"), "utf8").catch(() => "<p>\u62A5\u544A\u5C1A\u672A\u751F\u6210</p>");
    if (request.method === "HEAD") return new Response(null, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
    return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
  }],
  ["/api/touchstone/bizlines", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await createBizline(wsInfo.path, {
      name: data.name,
      domain: data.domain,
      description: data.description,
      dependencies: data.dependencies,
      criteria: data.criteria,
      cleanup: data.cleanup,
      prerequisites: data.prerequisites,
      steps: data.steps,
      note: data.note,
      source: "manual",
      createdBy: "ui"
    });
    return json({ ok: true, bizline: result.bizline, version: result.version.version });
  }],
  ["/api/touchstone/bizline/steps", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await applySteps(wsInfo.path, {
      bizlineId: data.bizlineId,
      baseVersion: Number(data.baseVersion),
      steps: data.steps,
      note: data.note,
      source: data.source === "ai_rewrite" ? "ai_rewrite" : "manual",
      createdBy: "ui"
    });
    return json({ ok: true, ...result, diffSummary: result.summary });
  }],
  ["/api/touchstone/bizline/meta", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const meta = await updateBizlineMeta(wsInfo.path, data.bizlineId, data.patch || {});
    return json({ ok: true, bizline: meta });
  }],
  ["/api/touchstone/bizline/activate", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await activateVersion(wsInfo.path, data.bizlineId, Number(data.version));
    return json({ ok: true, ...result });
  }],
  ["/api/touchstone/bizline/dismiss", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await dismissVersion(wsInfo.path, data.bizlineId, Number(data.version));
    return json({ ok: true, ...result });
  }],
  ["/api/touchstone/bizline/clear-impacted", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const meta = await clearImpacted(wsInfo.path, data.bizlineId);
    return json({ ok: true, bizline: meta });
  }],
  ["/api/touchstone/run/start", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const modelSelection = resolveModelSelection(ctx);
    const { run } = await startRun(ctx, {
      workspaceDir: wsInfo.path,
      bizlineId: data.bizlineId,
      version: data.version,
      modelSelection,
      source: "ui"
    });
    return json({ ok: true, run: { id: run.id, bizlineId: run.bizlineId, bizlineName: run.bizlineName, version: run.version, status: run.status } });
  }],
  ["/api/touchstone/run/cancel", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await cancelRun(ctx, wsInfo.path, data.runId);
    return json({ ok: result.ok, message: result.message, status: result.run?.status });
  }],
  ["/api/touchstone/git/status", ["GET"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    return json({ ok: true, git: await getGitStatus(ctx, wsInfo.path) });
  }],
  ["/api/touchstone/git/sync", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await syncGit(ctx, wsInfo.path, { modelSelection: resolveModelSelection(ctx) });
    return json(result);
  }],
  ["/api/touchstone/bizline/enable", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const bizline = await setBizlineEnabled(wsInfo.path, data.bizlineId, Boolean(data.enabled));
    return json({ ok: true, bizline });
  }],
  ["/api/touchstone/bizline/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const bizline = await deleteBizline(wsInfo.path, data.bizlineId, { by: "ui" });
    return json({ ok: true, bizline });
  }],
  ["/api/touchstone/bizline/restore", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const bizline = await restoreBizline(wsInfo.path, data.bizlineId);
    return json({ ok: true, bizline });
  }],
  ["/api/touchstone/bizlines/recycle", ["GET"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const items = await listRecycleBizlines(wsInfo.path);
    return json({ ok: true, items });
  }],
  ["/api/touchstone/bizline/rewrite-steps", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    if (!data.bizlineId) throw new StoreError("\u7F3A\u5C11 bizlineId");
    const meta = await getBizline(wsInfo.path, data.bizlineId);
    if (meta.deletedAt) throw new StoreError("\u4E1A\u52A1\u7EBF\u5728\u56DE\u6536\u7AD9\u4E2D\uFF0C\u8BF7\u5148\u6062\u590D\u540E\u518D\u6539\u5199", "INVALID");
    const latest = await readVersion(wsInfo.path, meta.id, meta.latestVersion);
    const modelSelection = resolveModelSelection(ctx);
    if (!modelSelection) throw new StoreError("\u672A\u914D\u7F6E\u53EF\u7528\u6A21\u578B\uFF0C\u65E0\u6CD5 AI \u6539\u5199\u6B65\u9AA4", "NO_MODEL");
    const prompt = buildRewritePrompt({ bizline: meta, version: latest, steps: latest.steps, instruction: String(data.instruction || ""), workspaceDir: wsInfo.path });
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir: wsInfo.path, prompt, modelSelection });
    const parsed = extractJson(reply);
    if (!parsed || !Array.isArray(parsed.steps)) {
      const hint = reply ? `\uFF1A${String(reply).slice(0, 200)}` : "\uFF08\u6A21\u578B\u8C03\u7528\u65E0\u8FD4\u56DE\uFF0C\u901A\u5E38\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u6216 API Key \u4E0D\u53EF\u7528\uFF09";
      throw new StoreError(`\u6A21\u578B\u672A\u8FD4\u56DE\u53EF\u89E3\u6790\u7684\u6539\u5199\u6B65\u9AA4 JSON${hint}`, "ANALYSIS_INVALID");
    }
    const normalized = normalizeSteps(parsed.steps, latest.steps);
    const diff = diffSteps(latest.steps, normalized);
    return json({ ok: true, summary: String(parsed.summary || ""), baseVersion: latest.version, steps: normalized, diff, diffSummary: summarizeDiff(diff) });
  }],
  ["/api/touchstone/config/environments", ["GET", "POST"], async (ctx, request, url) => {
    if (request.method === "GET") {
      const wsInfo2 = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
      return json({ ok: true, items: await listEnvironments(wsInfo2.path) });
    }
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, item: await createEnvironment(wsInfo.path, data) });
  }],
  ["/api/touchstone/config/environments/update", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const item = await updateEnvironment(wsInfo.path, data.id, data.patch || data);
    return json({ ok: true, item });
  }],
  ["/api/touchstone/config/environments/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, ...await deleteEnvironment(wsInfo.path, data.id) });
  }],
  ["/api/touchstone/config/accounts", ["GET", "POST"], async (ctx, request, url) => {
    if (request.method === "GET") {
      const wsInfo2 = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
      return json({ ok: true, items: await listAccounts(wsInfo2.path) });
    }
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, item: await createAccount(wsInfo.path, data) });
  }],
  ["/api/touchstone/config/accounts/update", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const item = await updateAccount(wsInfo.path, data.id, data.patch || data);
    return json({ ok: true, item });
  }],
  ["/api/touchstone/config/accounts/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, ...await deleteAccount(wsInfo.path, data.id) });
  }],
  ["/api/touchstone/config/materials", ["GET", "POST"], async (ctx, request, url) => {
    if (request.method === "GET") {
      const wsInfo2 = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
      const items = await listMaterials(wsInfo2.path, { keyword: url.searchParams.get("keyword") || "" });
      return json({ ok: true, items, total: items.length });
    }
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, item: await createMaterial(wsInfo.path, data) });
  }],
  ["/api/touchstone/config/materials/file", ["GET", "HEAD"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const id = url.searchParams.get("id");
    const { material, data } = await readMaterialFile(wsInfo.path, id);
    if (request.method === "HEAD") return new Response(null, { status: 200, headers: { "content-type": material.mime || "application/octet-stream" } });
    const filename = encodeURIComponent(material.fileName || `${id}.bin`);
    return new Response(data, {
      status: 200,
      headers: {
        "content-type": material.mime || "application/octet-stream",
        "content-disposition": `inline; filename*=UTF-8''${filename}`,
        "content-security-policy": "sandbox",
        "x-content-type-options": "nosniff"
      }
    });
  }],
  ["/api/touchstone/config/materials/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, ...await deleteMaterial(wsInfo.path, data.id, { force: Boolean(data.force) }) });
  }],
  ["/api/touchstone/config/menus", ["GET"], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
    const result = await listMenus(wsInfo.path, {
      keyword: url.searchParams.get("keyword") || "",
      page: url.searchParams.get("page") || 1,
      pageSize: url.searchParams.get("pageSize") || 50
    });
    return json({ ok: true, ...result });
  }],
  ["/api/touchstone/config/menus/sync", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const result = await startMenuSync(ctx, wsInfo.path, {
      accountId: data.accountId || void 0,
      apiPath: data.apiPath || void 0,
      modelSelection: resolveModelSelection(ctx)
    });
    return json({ ok: true, ...result });
  }],
  ["/api/touchstone/config/domains", ["GET", "POST"], async (ctx, request, url) => {
    if (request.method === "GET") {
      const wsInfo2 = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
      return json({ ok: true, items: await listDomains(wsInfo2.path) });
    }
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, item: await createDomain(wsInfo.path, data) });
  }],
  ["/api/touchstone/config/domains/update", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const item = await updateDomain(wsInfo.path, data.id, data.patch || data);
    return json({ ok: true, item });
  }],
  ["/api/touchstone/config/domains/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, ...await deleteDomain(wsInfo.path, data.id) });
  }],
  ["/api/touchstone/config/rules", ["GET", "POST"], async (ctx, request, url) => {
    if (request.method === "GET") {
      const wsInfo2 = resolveWorkspace(ctx, url.searchParams.get("workspaceId"));
      const data2 = await listRules(wsInfo2.path);
      return json({ ok: true, ...data2 });
    }
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, item: await createRule(wsInfo.path, data, "ui") });
  }],
  ["/api/touchstone/config/rules/update", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    const item = await updateRule(wsInfo.path, data.id, data.patch || data, "ui");
    return json({ ok: true, item });
  }],
  ["/api/touchstone/config/rules/delete", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const wsInfo = resolveWorkspace(ctx, data.workspaceId);
    return json({ ok: true, ...await deleteRule(wsInfo.path, data.id, "ui") });
  }],
  ["/api/touchstone/workspace/create", ["POST"], async (ctx, request) => {
    const data = await body(request);
    const reg = registryOf(ctx);
    const path = String(data.path || "").trim();
    if (!path) throw new StoreError("\u7F3A\u5C11\u5DE5\u4F5C\u533A\u76EE\u5F55\u8DEF\u5F84");
    const workspace = await reg.create(path);
    return json({ ok: true, workspace: { workspaceId: workspace.id, title: workspace.title || workspace.id, path: reg.environments.mainDirectory(workspace.defaultEnvironmentId) } });
  }]
];
function registerApiRoutes(ctx) {
  const connection = ctx.get("connection");
  if (!connection?.fetch?.register) return () => {
  };
  const disposers = [];
  for (const [path, methods, handler] of routes) {
    disposers.push(connection.fetch.register({
      path,
      methods,
      requestBody: "buffered",
      fetch: async (request) => {
        const url = new URL(request.url, "http://localhost");
        try {
          return await handler(ctx, request, url);
        } catch (error) {
          if (error instanceof StoreError || error instanceof RunnerError) return fail(error);
          return fail(error);
        }
      }
    }));
  }
  return () => {
    for (const dispose of disposers) {
      try {
        dispose();
      } catch {
      }
    }
  };
}

// src/index.js
var name = "dsh-touchstone";
var inject = ["tools"];
function parseActivationInput(raw) {
  const parts = String(raw || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return null;
  const bizlineId = parts[0];
  const version = Number(String(parts[1]).replace(/^v/i, ""));
  if (!bizlineId || !Number.isInteger(version)) return null;
  return { bizlineId, version };
}
function apply(ctx) {
  registerTools(ctx);
  ctx.inject(["connection"], () => {
    registerApiRoutes(ctx);
  });
  ctx.inject(["skills"], (scoped) => {
    const skills = scoped.get("skills");
    if (!skills?.register) return;
    scoped.effect(() => skills.register({
      name: "touchstone-bizline-editing",
      description: SKILL_DESCRIPTION,
      whenToUse: "\u9700\u8981\u8BFB\u53D6\u3001\u521B\u5EFA\u3001\u4FEE\u6539\u8BD5\u91D1\u77F3\u4E1A\u52A1\u7EBF\u6B65\u9AA4\u6216\u8FD0\u884C\u3001\u540C\u6B65\u4E1A\u52A1\u7EBF\u65F6",
      content: SKILL_CONTENT,
      invocation: { modelInvocable: true, userInvocable: true }
    }));
  });
  ctx.inject(["systemPrompt"], (scoped) => {
    const systemPrompt = scoped.get("systemPrompt");
    if (!systemPrompt?.section) return;
    scoped.effect(() => systemPrompt.section({
      name: "touchstone:guide",
      order: 850,
      text: GUIDE_TEXT,
      interpolate: false
    }));
  });
  ctx.inject(["commands"], (scoped) => {
    const commands = scoped.get("commands");
    if (!commands?.register) return;
    scoped.effect(() => commands.register({
      definitionId: "dsh-touchstone:status",
      name: "touchstone-status",
      description: "\u67E5\u770B\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u8BD5\u91D1\u77F3\u6982\u89C8\uFF08\u4E1A\u52A1\u7EBF\u3001\u5F85\u542F\u7528\u7248\u672C\u3001\u8FD0\u884C\u72B6\u6001\uFF09",
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent);
          const metas = await listBizlines(ws);
          let proposed = 0;
          for (const meta of metas) {
            const versions = await listVersions(ws, meta.id);
            proposed += versions.filter((v) => v.status === "proposed").length;
          }
          const running = activeRunId(ws);
          const lines = [
            `\u8BD5\u91D1\u77F3\u6982\u89C8\uFF08${ws}\uFF09`,
            `\u4E1A\u52A1\u7EBF\uFF1A${metas.length} \u6761\uFF0C\u5F85\u542F\u7528\u7248\u672C\uFF1A${proposed} \u4E2A`,
            running ? `\u6B63\u5728\u8FD0\u884C\uFF1A${running}` : "\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684\u6D4B\u8BD5",
            ...metas.slice(0, 12).map((m) => `- ${m.name}\uFF08${m.id}\uFF09v${m.activeVersion}${m.latestVersion !== m.activeVersion ? ` \u2192 \u6700\u65B0 v${m.latestVersion}` : ""}`)
          ];
          return { kind: "success", text: lines.join("\n") };
        } catch (error) {
          return { kind: "error", text: String(error?.message ?? error) };
        }
      }
    }));
    scoped.effect(() => commands.register({
      definitionId: "dsh-touchstone:activate",
      name: "touchstone-activate",
      description: "\u624B\u5DE5\u542F\u7528\u4E1A\u52A1\u7EBF\u7684\u67D0\u4E2A\u5F85\u542F\u7528\u7248\u672C\uFF08\u4EBA\u5DE5\u786E\u8BA4\u540E\u751F\u6548\uFF09",
      input: { hint: "<\u4E1A\u52A1\u7EBFID> <\u7248\u672C\u53F7>\uFF0C\u4F8B\u5982 bl_abc123 4" },
      handler: async (invocation) => {
        const parsed = parseActivationInput(invocation.rawInput);
        if (!parsed) return { kind: "error", text: "\u7528\u6CD5\uFF1A/touchstone-activate <\u4E1A\u52A1\u7EBFID> <\u7248\u672C\u53F7>\uFF0C\u4F8B\u5982 /touchstone-activate bl_abc123 4" };
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent);
          const meta = await getBizline(ws, parsed.bizlineId);
          const result = await activateVersion(ws, parsed.bizlineId, parsed.version);
          return { kind: "success", text: `\u5DF2\u542F\u7528\u300C${meta.name}\u300Dv${result.version.version}\uFF08\u539F\u751F\u6548\u7248\u672C v${result.previousVersion ?? result.version.version} \u5DF2\u5F52\u6863\uFF09` };
        } catch (error) {
          return { kind: "error", text: String(error?.message ?? error) };
        }
      }
    }));
    scoped.effect(() => commands.register({
      definitionId: "dsh-touchstone:sync",
      name: "touchstone-sync",
      description: "\u5BF9\u6BD4\u4E0A\u6B21\u540C\u6B65\u70B9\u4E4B\u540E\u7684 Git \u63D0\u4EA4\u5E76\u5206\u6790\u53D7\u5F71\u54CD\u4E1A\u52A1\u7EBF",
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent);
          const result = await syncGit(ctx, ws, { modelSelection: invocation.agent?.model?.current?.(), signal: invocation.signal });
          if (!result.ok) return { kind: "error", text: result.message || "\u540C\u6B65\u5931\u8D25" };
          if (result.upToDate) return { kind: "success", text: result.summary || "\u6CA1\u6709\u65B0\u7684\u4EE3\u7801\u63D0\u4EA4" };
          const affected = (result.affected || []).map((a) => `${a.name}${a.proposalVersion ? ` \u2192 \u5F85\u542F\u7528 v${a.proposalVersion}` : ""}\uFF1A${a.reason || ""}`).join("\n");
          return { kind: "success", text: `Git \u540C\u6B65\u5B8C\u6210\uFF1A${result.summary || ""}
${affected || "\u6CA1\u6709\u53D7\u5F71\u54CD\u7684\u4E1A\u52A1\u7EBF"}` };
        } catch (error) {
          return { kind: "error", text: String(error?.message ?? error) };
        }
      }
    }));
    scoped.effect(() => commands.register({
      definitionId: "dsh-touchstone:config",
      name: "touchstone-config",
      description: "\u67E5\u770B\u9879\u76EE\u914D\u7F6E\u6458\u8981\uFF08\u88AB\u6D4B\u5730\u5740\u3001\u8D26\u53F7\u3001\u7D20\u6750\u3001\u83DC\u5355\u540C\u6B65\u3001\u89C4\u5219\uFF09\u4E0E\u8FD0\u884C\u5C31\u7EEA\u60C5\u51B5",
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent);
          const [config, readiness] = await Promise.all([configOverview(ws), checkRunReadiness(ws)]);
          const lines = [
            `\u9879\u76EE\u914D\u7F6E\u6982\u89C8\uFF08${ws}\uFF09`,
            `\u88AB\u6D4B\u5730\u5740\uFF1A${config.environments.active ? `${config.environments.active.name}\uFF08${config.environments.active.baseUrl}\uFF09` : "\u672A\u914D\u7F6E\u542F\u7528\u73AF\u5883"}\uFF08\u5171 ${config.environments.total} \u4E2A\uFF09`,
            `\u6D4B\u8BD5\u8D26\u53F7\uFF1A\u542F\u7528 ${config.accounts.active} / \u5171 ${config.accounts.total}\uFF0C\u672A\u8BBE\u5BC6\u7801 ${config.accounts.withoutPassword}`,
            `\u6D4B\u8BD5\u7D20\u6750\uFF1A${config.materials.total} \u4E2A\uFF08\u4EC5\u672C\u5730\u4FDD\u5B58\uFF09`,
            `\u9879\u76EE\u83DC\u5355\uFF1A${config.menus.menuCount} \u6761\uFF0C\u540C\u6B65\u72B6\u6001 ${config.menus.status}${config.menus.syncedAt ? `\uFF08${config.menus.syncedAt}\uFF09` : ""}\uFF0C\u8FC7\u671F\u6B65\u9AA4 ${config.menus.staleCount}`,
            `\u9879\u76EE\u89C4\u5219\uFF1A\u542F\u7528 ${config.rules.enabled} / \u5171 ${config.rules.total}\uFF0C\u4FEE\u8BA2 ${config.rules.revisions} \u6761`,
            readiness.ok ? "\u8FD0\u884C\u5C31\u7EEA\uFF1A\u53EF\u4EE5\u53D1\u8D77\u8FD0\u884C" : `\u8FD0\u884C\u672A\u5C31\u7EEA\uFF1A${readiness.issues.join("\uFF1B")}`,
            ...readiness.warnings.map((w) => `- \u8B66\u544A\uFF1A${w}`)
          ];
          return { kind: "success", text: lines.join("\n") };
        } catch (error) {
          return { kind: "error", text: String(error?.message ?? error) };
        }
      }
    }));
    scoped.effect(() => commands.register({
      definitionId: "dsh-touchstone:menu-sync",
      name: "touchstone-menu-sync",
      description: "\u89E6\u53D1\u9879\u76EE\u83DC\u5355\u540C\u6B65\uFF08dsh \u4F1A\u8BDD\u767B\u5F55 \u2192 \u6293\u83DC\u5355 \u2192 \u89C4\u5219/AI \u5339\u914D \u2192 \u56DE\u5199\u6B65\u9AA4 page_path\uFF09",
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent);
          if (isMenuSyncing(ws)) return { kind: "error", text: "\u83DC\u5355\u540C\u6B65\u6B63\u5728\u8FDB\u884C\u4E2D\uFF0C\u8BF7\u7A0D\u5019" };
          await startMenuSync(ctx, ws, { modelSelection: invocation.agent?.model?.current?.() });
          return { kind: "success", text: "\u5DF2\u5F00\u59CB\u83DC\u5355\u540C\u6B65\uFF0C\u5B8C\u6210\u540E\u53EF\u5728\u300C\u9879\u76EE\u914D\u7F6E \u2192 \u9879\u76EE\u83DC\u5355\u300D\u67E5\u770B\u7ED3\u679C\u3002" };
        } catch (error) {
          return { kind: "error", text: String(error?.message ?? error) };
        }
      }
    }));
  });
  void listWorkspaces;
  void resolveWorkspace;
}
export {
  apply,
  inject,
  name
};
