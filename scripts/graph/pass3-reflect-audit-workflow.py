# Pass 3 반영: P3F가 되살린 기록(결정 22)의 블라인드 감사를 agy run_workflow로 돌리는 스크립트(pass3-audit-workflow.py와 같은 틀, 2026-12-10).
# 감독관(Gemini Neon)이 run_workflow(ScriptPath=<이 파일 절대 경로>, Args={"run": "main"})로 실행한다.
# Args: run(기본 main), bundles(감사 묶음 ID 목록, 주면 그것만. 안 주면 아직 통과하지 않은 묶음 전부), max_followups
# 일반 python3로는 돌지 않는다(agent·parallel·log·phase·args는 run_workflow가 넣어 준다).
#
# - 감사 묶음(P3A<g>__NNN)마다 새 맥락의 감사자 하나(model="inherit": 감독관과 같은 모델)
# - 감사자에게는 카드 묶음과 발췌 경로만 준다. 회차군·재판정·감사 키 파일 경로는 주지 않는다(블라인드)
# - 감사자가 보고한 뒤 스크립트가 audit-status로 통과 여부를 확인하고, [done]이 아니면 같은 감사자에게 검증 오류만 고치게 한다

import json
import os
import subprocess
import time

RUN = args.get("run", "main")
ROOT = os.path.join("data", "graph", "pass3", RUN)
OUT_DIR = os.path.join(ROOT, "audit", "workflow")
MAX_FOLLOWUPS = int(args.get("max_followups", 2))


def status_lines():
    out = subprocess.run(
        ["node", "scripts/graph/pass3-reflect.mjs", "revive-audit-status", f"--run={RUN}"],
        capture_output=True, text=True,
    ).stdout
    rows = {}
    for line in out.splitlines():
        line = line.strip()
        if line.startswith("[") and "] P3A" in line:
            rows[line.split("] ", 1)[1]] = line
    return rows


rows = status_lines()
only = set(args.get("bundles") or [])
if only - set(rows):
    raise ValueError(f"감사 입력에 없는 묶음: {sorted(only - set(rows))}")
ids = sorted(only) if only else sorted(b for b, line in rows.items() if not line.startswith("[done]"))
if not ids:
    raise ValueError("감사할 묶음이 없다(모두 통과했거나 revive-audit-input을 하지 않았다)")

AUDITOR = """너는 GraphRAG Pass 3 블라인드 감사자다. 감사 묶음 하나만 맡는다.
1. docs/graphrag/GRAPH_RAG_PASS3_AUDIT.md와 docs/graphrag/GRAPH_RAG_PASS3_RULES.md를 읽어라. 판정 기준은 규칙 3절이고, 일하는 방법은 AUDIT 문서다.
   AUDIT 문서 1절에서 읽지 말라고 한 파일은 열지 마라. data/graph/pass3/{run}/reflect/ 아래도 열지 마라. 카드의 원래 기록이나 다른 판정자의 판정을 찾지 마라.
2. 입력 {input}, 발췌 {excerpts}. 카드 {cards}장이다. 카드마다 먼저 원문을 읽고 스스로 정리한 뒤 카드의 칸과 비교하라.
   발췌에 없는 앞뒤 문맥은 node scripts/graph/pass3.mjs show <scene_id> [시작 끝] 으로 읽는다. ID는 node scripts/graph/pass3.mjs entity <이름>.
3. 출력 {output} 하나만 써라. schema_version은 pass3-audit-shard-0.1.0, bundle_id는 {bundle_id}, auditor_model은 너의 실제 모델명이다.
4. node scripts/graph/pass3-review.mjs audit-validate {bundle_id} --run={run} 을 실행한다. 실패하면 오류난 곳만 고쳐 최대 3회 다시 실행한다.
5. AUDIT 문서 6절 형식의 보고를 finish 도구로 한 번에 내라."""

REPORT = {"type": "string"}


def bundle_info(bid):
    with open(os.path.join(ROOT, "audit", "bundles", f"{bid}.json"), encoding="utf-8") as f:
        doc = json.load(f)
    return {
        "bundle_id": bid,
        "cards": len(doc["cards"]),
        "input": os.path.join(ROOT, "audit", "bundles", f"{bid}.json"),
        "excerpts": os.path.join(ROOT, "audit", "bundles", f"{bid}.excerpts.txt"),
        "output": os.path.join(ROOT, "audit", "shards", f"{bid}.json"),
    }


async def audit(bid):
    b = bundle_info(bid)
    rec = {"bundle_id": bid, "started_at": time.time(), "turns": [], "error": None}
    auditor = agent(AUDITOR.format(run=RUN, **b), schema=REPORT, role=f"Pass 3 되살림 감사자 {bid}", model="inherit")
    try:
        report = await auditor("지시대로 이 묶음을 감사하라.")
        rec["turns"].append({"kind": "first", "report": report, "status_after": status_lines().get(bid)})
        for _ in range(MAX_FOLLOWUPS):
            line = rec["turns"][-1]["status_after"]
            if line and line.startswith("[done]"):
                break
            report = await auditor(
                f"감독 스크립트가 확인해 보니 이 묶음이 통과 상태가 아니다: {line}\n"
                f"node scripts/graph/pass3-review.mjs audit-validate {bid} --run={RUN} 를 실행해 오류난 곳만 고치고, 6절 형식으로 다시 보고하라."
            )
            rec["turns"].append({"kind": "followup", "report": report, "status_after": status_lines().get(bid)})
    except Exception as e:
        rec["error"] = repr(e)
    rec["ended_at"] = time.time()
    rec["minutes"] = round((rec["ended_at"] - rec["started_at"]) / 60, 1)
    rec["final_status"] = status_lines().get(bid)
    with open(os.path.join(OUT_DIR, f"{bid}.json"), "w", encoding="utf-8") as f:
        json.dump(rec, f, ensure_ascii=False, indent=2)
    return {
        "bundle_id": bid,
        "final_status": rec["final_status"],
        "turns": len(rec["turns"]),
        "minutes": rec["minutes"],
        "error": rec["error"],
        "first_line": (rec["turns"][-1]["report"].splitlines() or [""])[0] if rec["turns"] else None,
    }


os.makedirs(OUT_DIR, exist_ok=True)
phase(f"Pass 3 되살림 감사 ({RUN}, {len(ids)}묶음)")
log(f"묶음 {len(ids)}개 동시 실행, 재요청 최대 {MAX_FOLLOWUPS}번")
results = await parallel(ids, audit)
summary = {"run": RUN, "layer": "reflect_revive", "bundles": results}
with open(os.path.join(OUT_DIR, f"summary_revive_{int(time.time())}.json"), "w", encoding="utf-8") as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)
print(json.dumps(summary, ensure_ascii=False, indent=2))
