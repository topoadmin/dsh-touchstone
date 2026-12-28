#!/usr/bin/env python3
"""从旧平台 test_platform.db + 素材目录迁移到 dsh-touchstone 工作区 .dsh-touchstone/。"""
import argparse
import base64
import hashlib
import json
import os
import re
import shutil
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path

SRC_TOUCHSTONE = Path(r"D:\AIAPP\touchstone\backend")


def iso(value):
    if not value:
        return None
    s = str(value).strip().replace(" ", "T")
    if s.endswith("Z") or "+" in s[10:]:
        return s
    return s + "Z"


def now_iso():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%f")[:-3] + "Z"


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")


def password_ref(account_id):
    safe = re.sub(r"[^A-Z0-9]", "_", account_id.upper())
    return f"TOUCHSTONE_ACCOUNT_{safe}_PASSWORD"


def decrypt_password(stored, fernet):
    if not stored:
        return ""
    s = str(stored)
    if not s.startswith("enc:v1:"):
        return s
    if fernet is None:
        return ""
    try:
        return fernet.decrypt(s[len("enc:v1:"):].encode("ascii")).decode("utf-8")
    except Exception:
        return ""


def load_fernet(secret):
    if not secret:
        return None
    try:
        from cryptography.fernet import Fernet
    except Exception:
        print("[WARN] 未安装 cryptography，跳过密码解密")
        return None
    key = base64.urlsafe_b64encode(hashlib.sha256(secret.encode("utf-8")).digest())
    return Fernet(key)


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", default=str(SRC_TOUCHSTONE / "test_platform.db"))
    ap.add_argument("--materials-root", default=None)
    ap.add_argument("--old-root", default=str(SRC_TOUCHSTONE))
    ap.add_argument("--workspace", required=True)
    ap.add_argument("--project-id", type=int, default=1)
    ap.add_argument("--lines", default="all")
    ap.add_argument("--secret-key-file", default=None)
    ap.add_argument("--no-backup", action="store_true")
    args = ap.parse_args()

    old_root = Path(args.old_root)
    materials_root = Path(args.materials_root) if args.materials_root else old_root / "data" / "materials"
    ws = Path(args.workspace)
    data_dir = ws / ".dsh-touchstone"

    if data_dir.exists():
        if args.no_backup:
            shutil.rmtree(data_dir)
        else:
            backup = ws / f".dsh-touchstone.bak-{datetime.now().strftime('%Y%m%d-%H%M%S')}"
            shutil.move(str(data_dir), str(backup))
            print(f"[INFO] 已备份原数据目录到 {backup}")
    (data_dir / "config").mkdir(parents=True, exist_ok=True)
    (data_dir / "bizlines").mkdir(parents=True, exist_ok=True)
    (data_dir / "versions").mkdir(parents=True, exist_ok=True)
    (data_dir / "runs").mkdir(parents=True, exist_ok=True)
    (data_dir / "materials").mkdir(parents=True, exist_ok=True)

    secret_file = Path(args.secret_key_file) if args.secret_key_file else old_root / ".dev_jwt_secret"
    secret = secret_file.read_text(encoding="utf-8").strip() if secret_file.is_file() else ""
    fernet = load_fernet(secret)

    con = sqlite3.connect(str(args.db))
    con.row_factory = sqlite3.Row
    pid = args.project_id
    report = {"warnings": [], "counts": {}}

    # ---- project meta ----
    project = con.execute("select * from projects where id=?", (pid,)).fetchone()
    cfg = json.loads(project["config"]) if project and project["config"] else {}
    created = now_iso()
    project_json = {
        "version": 1,
        "createdAt": created,
        "updatedAt": created,
        "settings": {"runConcurrency": 1, "stepTimeoutMs": 300000, "healEnabled": True, "maxHealPerRun": 1},
        "meta": {
            "name": (project["name"] if project else "") or "",
            "description": (project["description"] if project else "") or "",
            "apiPrefix": cfg.get("api_prefix", ""),
            "menuApiPath": cfg.get("menu_api_path", "/prod-api/system/menu/list"),
            "loginModeHints": {
                "pc": "localStorage.loginMode='local'",
                "h5": "localStorage['h5:loginMode']='local'",
            },
            "legacyProjectId": pid,
        },
    }
    write_json(data_dir / "project.json", project_json)

    # ---- environments ----
    env_items = []
    for row in con.execute("select * from test_environments where project_id=? order by id", (pid,)).fetchall():
        env_items.append({
            "id": f"env_{row['id']}", "legacyId": row["id"], "name": row["name"] or "",
            "kind": (row["kind"] or "pc").lower(), "baseUrl": row["base_url"] or "",
            "description": row["description"] or "", "isActive": bool(row["is_active"]),
            "createdAt": iso(row["created_at"]) or created, "updatedAt": iso(row["updated_at"]) or created,
        })
    write_json(data_dir / "config" / "environments.json", {"version": 1, "items": env_items})
    report["counts"]["environments"] = len(env_items)

    # ---- accounts + secrets ----
    accounts, secrets = [], {}
    decrypt_ok = 0
    for row in con.execute("select * from test_accounts where project_id=? order by id", (pid,)).fetchall():
        aid = f"acc_{row['id']:04d}"
        ref = password_ref(aid)
        password = decrypt_password(row["password_encrypted"], fernet)
        if password:
            secrets[ref] = password
            decrypt_ok += 1
        elif row["password_encrypted"]:
            report["warnings"].append(f"账号 {row['username']} 密码解密失败")
        accounts.append({
            "id": aid, "legacyId": row["id"], "roleLabel": row["role_label"] or "",
            "username": row["username"] or "", "passwordRef": ref, "note": row["note"] or "",
            "isActive": bool(row["is_active"]),
            "createdAt": iso(row["created_at"]) or created, "updatedAt": iso(row["updated_at"]) or created,
        })
    write_json(data_dir / "config" / "accounts.json", {"version": 1, "items": accounts})
    write_json(data_dir / "secrets.local.json", {"version": 1, "secrets": secrets})
    try:
        os.chmod(data_dir / "secrets.local.json", 0o600)
    except OSError:
        pass
    report["counts"]["accounts"] = len(accounts)
    report["counts"]["passwordsDecrypted"] = decrypt_ok

    # ---- materials ----
    materials, mat_id_map, mat_missing = [], {}, 0
    for row in con.execute("select * from test_materials where project_id=? order by id", (pid,)).fetchall():
        mid = f"mat_{row['id']:04d}"
        mat_id_map[int(row["id"])] = mid
        old_rel = str(row["file_path"] or "").replace("\\", "/")
        candidates = [old_root / old_rel, old_root / "data" / "materials" / str(pid) / Path(old_rel).name]
        src = next((p for p in candidates if p.is_file()), None)
        file_name = row["file_name"] or Path(old_rel).name or f"{mid}.bin"
        stored_rel = f"materials/{mid}/{file_name}"
        target = data_dir / stored_rel
        size = int(row["file_size"] or 0)
        digest = ""
        if src is not None:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, target)
            size = target.stat().st_size
            digest = sha256_file(target)
        else:
            mat_missing += 1
            report["warnings"].append(f"素材 {row['id']}「{row['name']}」源文件不存在")
        materials.append({
            "id": mid, "legacyId": row["id"], "name": row["name"] or "", "usageDesc": row["usage_desc"] or "",
            "fileName": file_name, "uploadFileName": row["upload_filename"] or "",
            "mime": row["mime"] or "application/octet-stream", "size": size, "sha256": digest,
            "storedPath": stored_rel, "source": "legacy_import", "createdAt": iso(row["created_at"]) or created,
        })
    write_json(data_dir / "config" / "materials.json", {"version": 1, "items": materials})
    report["counts"]["materials"] = len(materials)
    report["counts"]["materialsMissingFile"] = mat_missing

    # ---- domains ----
    domains = []
    for row in con.execute("select * from business_domains where project_id=? order by sort_order,id", (pid,)).fetchall():
        domains.append({
            "id": f"dom_{str(row['code'] or row['id']).lower()}", "legacyId": row["id"], "code": row["code"] or "",
            "name": row["name"] or "", "sortOrder": int(row["sort_order"] or 0), "description": row["description"] or "",
        })
    write_json(data_dir / "config" / "domains.json", {"version": 1, "items": domains})
    report["counts"]["domains"] = len(domains)
    domain_by_id = {int(d["legacyId"]): d for d in domains}

    # ---- menus ----
    sync_old = cfg.get("menu_sync") if isinstance(cfg.get("menu_sync"), dict) else {}
    menu_items = []
    for row in con.execute("select * from project_menu_pages where project_id=? order by sort_order,id", (pid,)).fetchall():
        menu_items.append({
            "id": f"menu_{row['id']:04d}", "legacyId": row["id"], "name": row["name"] or "",
            "routePath": row["route_path"] or "", "component": row["component"] or "",
            "menuChain": row["menu_chain"] or "", "isHidden": bool(row["is_hidden"]),
            "sortOrder": int(row["sort_order"] or 0),
        })
    menus = {
        "version": 1,
        "apiPath": cfg.get("menu_api_path") or "/prod-api/system/menu/list",
        "sync": {
            "status": sync_old.get("status") or ("done" if menu_items else "idle"),
            "stage": sync_old.get("stage") or ("完成" if menu_items else ""),
            "message": sync_old.get("message") or "",
            "startedAt": iso(sync_old.get("started_at")),
            "syncedAt": iso(sync_old.get("synced_at")),
            "sourceAccount": sync_old.get("source_account") or "",
            "menuCount": int(sync_old.get("menu_count") or len(menu_items)),
            "matchedRule": int(sync_old.get("matched_rule") or 0),
            "matchedAi": int(sync_old.get("matched_ai") or 0),
            "unmatched": int(sync_old.get("unmatched") or 0),
            "totalSteps": int(sync_old.get("total_steps") or 0),
            "boundSteps": int(sync_old.get("bound_steps") or 0),
        },
        "appliedLog": [],
        "items": menu_items,
    }
    write_json(data_dir / "menus.json", menus)
    report["counts"]["menus"] = len(menu_items)

    # ---- rules + revisions ----
    rule_id_map = {}
    rule_items = []
    for row in con.execute("select * from project_rules where project_id=? order by id", (pid,)).fetchall():
        rid = f"rule_{row['id']:04d}"
        rule_id_map[int(row["id"])] = rid
        try:
            keywords = json.loads(row["keywords"]) if row["keywords"] else []
        except Exception:
            keywords = []
        if not isinstance(keywords, list):
            keywords = []
        rule_items.append({
            "id": rid, "legacyId": row["id"], "title": row["title"] or "", "content": row["content"] or "",
            "trigger": "keywords" if (row["trigger"] or "") == "keywords" else "always_on",
            "keywords": [str(k) for k in keywords], "enabled": bool(row["enabled"]),
            "revision": 0, "createdBy": row["created_by"] or "", "updatedBy": row["updated_by"] or "",
            "createdAt": iso(row["created_at"]) or created, "updatedAt": iso(row["updated_at"]) or created,
        })
    revisions = []
    for row in con.execute("select * from project_rule_revisions where rule_id in (select id from project_rules where project_id=?) order by id", (pid,)).fetchall():
        try:
            keywords = json.loads(row["keywords"]) if row["keywords"] else []
        except Exception:
            keywords = []
        revisions.append({
            "id": f"rev_{row['id']:04d}", "ruleId": rule_id_map.get(int(row["rule_id"]), ""),
            "version": int(row["version"] or 1), "title": row["title"] or "", "content": row["content"] or "",
            "trigger": "keywords" if (row["trigger"] or "") == "keywords" else "always_on",
            "keywords": [str(k) for k in keywords] if isinstance(keywords, list) else [],
            "action": row["action"] or "create", "changedBy": row["changed_by"] or "",
            "createdAt": iso(row["created_at"]) or created,
        })
    for item in rule_items:
        rv = [r["version"] for r in revisions if r["ruleId"] == item["id"]]
        item["revision"] = max(rv) if rv else 1
    write_json(data_dir / "config" / "rules.json", {"version": 1, "items": rule_items, "revisions": revisions})
    report["counts"]["rules"] = len(rule_items)
    report["counts"]["ruleRevisions"] = len(revisions)

    # ---- business lines + steps ----
    line_rows = con.execute("select * from business_lines where project_id=? order by sort_order,code,id", (pid,)).fetchall()
    selected_codes = None
    if (args.lines or "all").strip().lower() != "all":
        selected_codes = {x.strip().upper() for x in args.lines.split(",") if x.strip()}
    lines_count = steps_count = 0
    for line in line_rows:
        if selected_codes and str(line["code"] or "").upper() not in selected_codes:
            continue
        bid = f"bl_legacy_{line['id']}"
        dom = domain_by_id.get(int(line["domain_id"])) if line["domain_id"] is not None else None
        try:
            prereqs = json.loads(line["prerequisites"]) if line["prerequisites"] else []
        except Exception:
            prereqs = []
        if not isinstance(prereqs, list):
            prereqs = []
        norm_prereqs = []
        for p in prereqs:
            if not isinstance(p, dict):
                continue
            key = str(p.get("key") or "").strip()
            label = str(p.get("label") or "").strip()
            if not key or not label:
                continue
            where = p.get("where_to_add") if isinstance(p.get("where_to_add"), dict) else {}
            norm_prereqs.append({
                "key": key[:64], "label": label[:300],
                "kind": str(p.get("kind") or "data").strip() or "data",
                "strategy": str(p.get("strategy") or "check").strip() or "check",
                "required": bool(p.get("required", True)),
                "where_to_add": {
                    "page_path": str(where.get("page_path") or "").strip(),
                    "menu_name": str(where.get("menu_name") or "").strip(),
                    "hint": str(where.get("hint") or "").strip(),
                },
            })
        meta = {
            "id": bid, "legacyId": line["id"], "code": line["code"] or "", "name": line["name"] or "",
            "domain": (dom["name"] if dom else "未分组"), "domainCode": dom["code"] if dom else "",
            "description": line["description"] or "", "dependencies": line["dependencies"] or "",
            "criteria": line["criteria"] or "", "cleanup": line["cleanup"] or "",
            "prerequisites": norm_prereqs, "enabled": bool(line["enabled"]) if line["enabled"] is not None else True,
            "sortOrder": int(line["sort_order"] or 0), "deletedAt": iso(line["deleted_at"]),
            "deletedBy": line["deleted_by"] or "", "createdAt": iso(line["created_at"]) or created,
            "updatedAt": iso(line["updated_at"]) or created,
            "activeVersion": 1, "latestVersion": 1, "impacted": None, "lastRun": None,
        }
        steps = []
        for s in con.execute("select * from business_line_steps where line_id=? order by seq,id", (line["id"],)).fetchall():
            try:
                data_meta = json.loads(s["data_meta"]) if s["data_meta"] else {}
            except Exception:
                data_meta = {}
            if not isinstance(data_meta, dict):
                data_meta = {}
            page_path = str(s["page_path"] or "").strip() or str(data_meta.get("page_path") or "").strip()
            try:
                old_mat_ids = json.loads(s["material_ids"]) if s["material_ids"] else []
            except Exception:
                old_mat_ids = []
            if not isinstance(old_mat_ids, list):
                old_mat_ids = []
            if not old_mat_ids and s["material_id"]:
                old_mat_ids = [s["material_id"]]
            new_mat_ids = []
            for old_mid in old_mat_ids:
                try:
                    mapped = mat_id_map.get(int(old_mid))
                except (TypeError, ValueError):
                    mapped = None
                if mapped:
                    new_mat_ids.append(mapped)
                else:
                    report["warnings"].append(f"步骤 {s['id']} 引用的素材 {old_mid} 不存在")
            stage = str(s["stage"] or "test")
            if stage not in ("prepare", "check", "test"):
                stage = "test"
            steps.append({
                "id": f"st_{s['id']}", "title": s["title"] or "", "goal": s["goal"] or "",
                "menu_name": s["menu_name"] or "", "entry_name": s["entry_name"] or "",
                "button_name": s["button_name"] or "", "description": s["description"] or "",
                "expected": s["expected"] or "", "page_path": page_path,
                "material_ids": new_mat_ids, "stage": stage, "data_meta": data_meta,
                "exec": {"kind": "session"},
            })
        write_json(data_dir / "bizlines" / f"{bid}.json", meta)
        version = {
            "bizlineId": bid, "version": 1, "status": "active", "source": "import",
            "note": f"自旧平台迁移（原编号 {line['code'] or ''}）", "baseVersion": None,
            "createdAt": created, "createdBy": "legacy-import", "steps": steps, "analysis": None,
        }
        write_json(data_dir / "versions" / bid / "v1.json", version)
        lines_count += 1
        steps_count += len(steps)
    report["counts"]["businessLines"] = lines_count
    report["counts"]["steps"] = steps_count

    # update menus sync stats to reflect migrated steps if missing
    sync = menus["sync"]
    if not sync.get("totalSteps"):
        sync["totalSteps"] = steps_count
        sync["boundSteps"] = 0
    write_json(data_dir / "menus.json", menus)

    # 本地敏感文件与素材二进制不随 Git 提交
    gi = ws / ".gitignore"
    existing = gi.read_text(encoding="utf-8") if gi.is_file() else ""
    lines = [x for x in existing.splitlines()]
    for entry in (".dsh-touchstone/secrets.local.json", ".dsh-touchstone/materials/"):
        if entry not in lines:
            lines.append(entry)
    gi.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")

    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
