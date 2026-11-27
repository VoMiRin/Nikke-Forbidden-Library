# Pass 2 D 점검 패스를 agy run_workflow로 돌리는 스크립트(2026-11-27, 본 실행 2회차 감사 뒤 실험).
# agy 감독관이 run_workflow(ScriptPath=<이 파일 절대 경로>, Args={"run": "main", "wave": N})로 실행한다.
# Args: run(기본 main), wave(그 회차 묶음만), bundles(묶음 ID 목록), max_followups
# 일반 python3로는 돌지 않는다(agent·parallel·log·args는 run_workflow가 넣어 준다).
#
# - 판정(pass2-d-workflow.py)이 끝나 [done]인 묶음마다 새 맥락의 점검자 하나(model="inherit")를 띄운다.
#   점검자는 판정자와 맥락을 나누지 않는다. 판정 기준은 D_RULES, 점검 순서는 D_CHECK다
# - 점검 전 shard·stamp를 <run root>/check/before/에 한 번만 복사한다(이미 있으면 덮지 않는다).
#   점검 전후 비교는 pass2-d.mjs check-diff가 한다
# - 시작할 때 [done]이 아닌 묶음은 점검하지 않고 결과에 적는다
# - 점검자가 보고한 뒤 status로 통과를 확인하고, [done]이 아니면 같은 점검자에게 다시 맡긴다(최대 MAX_FOLLOWUPS번)
# - 점검자 보고·턴 수·시간은 <run root>/check/workflow/<bundle_id>.json에 쓴다

import json
import os
import shutil
import subprocess
import time

RUN = args.get("run", "main")
RUN_DIRS = {"pilot": "d-pilot", "retest": "d-retest", "main": "d"}
ROOT = os.path.join("data", "graph", "pass2", RUN_DIRS[RUN])
CHECK_DIR = os.path.join(ROOT, "check")
BEFORE_DIR = os.path.join(CHECK_DIR, "before")
OUT_DIR = os.path.join(CHECK_DIR, "workflow")
MAX_FOLLOWUPS = int(args.get("max_followups", 2))

with open(os.path.join(ROOT, "bundles", "plan.json"), encoding="utf-8") as f:
    plan = json.load(f)
only = set(args.get("bundles") or [])
wave = args.get("wave")
if only - {b["bundle_id"] for b in plan["bundles"]}:
    raise ValueError(f"계획에 없는 묶음: {sorted(only - {b['bundle_id'] for b in plan['bundles']})}")
bundles = [
    b for b in plan["bundles"]
    if (not only or b["bundle_id"] in only) and (wave is None or int(b["wave"]) == int(wave))
]
if not bundles:
    raise ValueError(f"고른 묶음이 없다(wave={wave}, bundles={sorted(only)})")

CHECK = """너는 GraphRAG Pass 2 D 점검자다. 판정이 끝난 묶음 하나의 출력을 원문과 대조해 고친다.
1. docs/graphrag/GRAPH_RAG_PASS2_D_RULES.md와 docs/graphrag/GRAPH_RAG_PASS2_D_CHECK.md를 읽어라.
   판정 기준은 규칙이, 점검 순서는 점검 지침이 전부다.
   명세·설계·감독관 지시서·scripts 소스·다른 묶음의 출력·감사 파일·data/graph/pass2/d/check/ 아래 파일은 읽지 마라.
2. 입력 {input}, 발췌 {script}, 점검할 출력 {output}. 출력은 다른 판정자가 썼다.
   relation_or_change·호칭 요약·앞 단계 맥락·출력의 rationale은 근거가 아니다. 원문으로 확인하라.
3. 점검 지침 2절 순서대로 단위마다, 메모마다 원문을 넓게(show) 보고 3절 항목을 묻는다.
   맞는 기록은 그대로 두고, 고칠 것은 {output}에서만 고친다.
4. 원문은 show, 단위·메모 요약은 cand, ID는 entity로 확인한다.
   검색은 node scripts/graph/pass2-d.mjs grep <검색어> --bundle={bundle_id} --unit=<unit_id> [--title=<title_id>[,…]] --run={run} 이고, 판정 때 쓴 것과 합쳐 규칙 3.12 한도 안에서만 쓴다.
5. {validate}를 그대로 실행한다. 실패하면 최대 3회 수정·재시도한다.
   경고는 원문으로 확인하고 남긴 이유를 보고하라. 통과하려고 근거를 지어내거나 규칙을 고치지 마라.
6. 점검 지침 4절 형식의 보고를 finish 도구로 한 번에 내라."""

REPORT = {"type": "string"}


def status_line(bundle_id):
    out = subprocess.run(
        ["node", "scripts/graph/pass2-d.mjs", "status", f"--run={RUN}"],
        capture_output=True, text=True,
    ).stdout
    for line in out.splitlines():
        if f"] {bundle_id} " in line:
            return line.strip()
    return None


def snapshot(bid):
    for sub in ("shards", "stamps"):
        src = os.path.join(ROOT, sub, f"{bid}.json")
        dst_dir = os.path.join(BEFORE_DIR, sub)
        dst = os.path.join(dst_dir, f"{bid}.json")
        os.makedirs(dst_dir, exist_ok=True)
        if not os.path.exists(dst):
            shutil.copyfile(src, dst)


async def check(b):
    bid = b["bundle_id"]
    rec = {"bundle_id": bid, "started_at": time.time(), "turns": [], "error": None}
    first = status_line(bid)
    rec["status_before"] = first
    if not (first and first.startswith("[done]")):
        rec["error"] = f"판정이 끝나지 않은 묶음이라 점검하지 않음: {first}"
    else:
        snapshot(bid)
        prompt = CHECK.format(run=RUN, **b)
        checker = agent(prompt, schema=REPORT, role=f"D 점검자 {bid}", model="inherit")
        try:
            report = await checker("지시대로 이 묶음의 출력을 점검하라.")
            rec["turns"].append({"kind": "first", "report": report, "status_after": status_line(bid)})
            for _ in range(MAX_FOLLOWUPS):
                line = rec["turns"][-1]["status_after"]
                if line and line.startswith("[done]"):
                    break
                report = await checker(
                    f"감독 스크립트가 확인해 보니 이 묶음이 통과 상태가 아니다: {line}\n"
                    f"{b['validate']}를 실행해 오류를 고치고(지시 5번), 점검 지침 4절 형식으로 다시 보고하라."
                )
                rec["turns"].append({"kind": "followup", "report": report, "status_after": status_line(bid)})
        except Exception as e:  # 한 묶음의 실패가 다른 묶음을 취소하지 않게 한다
            rec["error"] = repr(e)
    rec["ended_at"] = time.time()
    rec["minutes"] = round((rec["ended_at"] - rec["started_at"]) / 60, 1)
    rec["final_status"] = status_line(bid)
    with open(os.path.join(OUT_DIR, f"{bid}.json"), "w", encoding="utf-8") as f:
        json.dump(rec, f, ensure_ascii=False, indent=2)
    return {
        "bundle_id": bid,
        "final_status": rec["final_status"],
        "checker_turns": len(rec["turns"]),
        "minutes": rec["minutes"],
        "error": rec["error"],
        "first_line": (rec["turns"][-1]["report"].splitlines() or [""])[0] if rec["turns"] else None,
    }


os.makedirs(OUT_DIR, exist_ok=True)
phase(f"D 점검 ({RUN}{'' if wave is None else f' 회차 {wave}'}, {len(bundles)}묶음)")
log(f"묶음 {len(bundles)}개 동시 실행, 재요청 최대 {MAX_FOLLOWUPS}번")
results = await parallel(bundles, check)
summary = {"run": RUN, "bundles": results}
with open(os.path.join(OUT_DIR, "summary.json"), "w", encoding="utf-8") as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)
print(json.dumps(summary, ensure_ascii=False, indent=2))
