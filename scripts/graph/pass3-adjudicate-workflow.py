# Pass 3 최종 판정(감사에서 갈린 기록)을 agy run_workflow로 돌리는 스크립트(재판정 스크립트를 따른다, 2026-12-08).
# 감독관이 run_workflow(ScriptPath=<이 파일 절대 경로>, Args={"run": "main", "group": 1})로 실행한다.
# Args: run(기본 main), group(필수), bundles(최종 판정 묶음 ID 목록, 주면 그것만), max_followups
# 일반 python3로는 돌지 않는다(agent·parallel·log·phase·args는 run_workflow가 넣어 준다).
#
# - 최종 판정 묶음(P3J<g>__NNN)마다 새 맥락의 판정자 하나(model="inherit": 감독관과 같은 모델). 판정자끼리 맥락을 나누지 않는다
# - 판정자가 보고한 뒤 스크립트가 adjudicate-status(읽기 전용)로 통과 여부를 확인한다. [done]이 아니면 같은 판정자에게 다시 맡긴다
# - 묶음 하나가 예외로 끝나도 나머지는 계속한다
# - 판정자 보고·턴 수·시간은 <run root>/adjudication/workflow/<bundle_id>.json에 쓰고, 감독관에게는 요약만 출력한다

import json
import os
import subprocess
import time

RUN = args.get("run", "main")
GROUP = int(args["group"])
ROOT = os.path.join("data", "graph", "pass3", RUN)
OUT_DIR = os.path.join(ROOT, "adjudication", "workflow")
MAX_FOLLOWUPS = int(args.get("max_followups", 2))

with open(os.path.join(ROOT, "adjudication", f"plan_g{GROUP:02d}.json"), encoding="utf-8") as f:
    plan = json.load(f)
only = set(args.get("bundles") or [])
if only - {b["bundle_id"] for b in plan["bundles"]}:
    raise ValueError(f"계획에 없는 묶음: {sorted(only - {b['bundle_id'] for b in plan['bundles']})}")
bundles = [b for b in plan["bundles"] if not only or b["bundle_id"] in only]
if not bundles:
    raise ValueError("고른 묶음이 없다")

JUDGE = """너는 GraphRAG Pass 3 최종 판정자다. 최종 판정 묶음 하나만 맡는다.
1. docs/graphrag/GRAPH_RAG_PASS3_RULES.md(판정 기준)와 docs/graphrag/GRAPH_RAG_PASS3_ADJUDICATE.md(이 일의 입력·출력·순서)를 읽어라.
   ADJUDICATE 문서 8절에서 읽지 말라고 한 파일은 열지 마라. Pass 2 D 규칙(docs/graphrag/GRAPH_RAG_PASS2_D_RULES.md)은 필요할 때 찾아봐도 된다.
2. 입력 {input}, 발췌 {excerpts}. 감사에서 갈린 기록 {items}건이다.
   기록마다 먼저 원문을 읽고 스스로 판단한 뒤 네 의견(GPT 1·2, 재판정자(Carbon 또는 Opus), Neon)과 비교하라. 의견은 참고 자료이고 다수결로 정하지 않는다.
   발췌에 없는 앞뒤 문맥은 node scripts/graph/pass3.mjs show <scene_id> [시작 끝] 으로 읽는다. ID는 node scripts/graph/pass3.mjs entity <이름>.
3. 출력 {output} 하나만 써라. schema_version은 pass3-review-shard-0.1.0, bundle_id는 {bundle_id}다.
4. node scripts/graph/pass3-review.mjs adjudicate-validate {bundle_id} --run={run} 을 실행한다. 실패하면 최대 3회 고쳐 다시 실행한다.
   경고는 원문으로 확인하고 남긴 이유를 보고하라. 통과하려고 근거를 지어내거나 판정을 바꾸지 마라.
5. ADJUDICATE 문서 7절 형식의 보고를 finish 도구로 한 번에 내라."""

REPORT = {"type": "string"}


def status_line(bundle_id):
    out = subprocess.run(
        ["node", "scripts/graph/pass3-review.mjs", "adjudicate-status", f"--group={GROUP}", f"--run={RUN}"],
        capture_output=True, text=True,
    ).stdout
    for line in out.splitlines():
        if line.strip().endswith(f"] {bundle_id}"):
            return line.strip()
    return None


async def judge(b):
    bid = b["bundle_id"]
    rec = {"bundle_id": bid, "started_at": time.time(), "turns": [], "error": None}
    prompt = JUDGE.format(run=RUN, **b)
    judge_agent = agent(prompt, schema=REPORT, role=f"Pass 3 최종 판정자 {bid}", model="inherit")
    try:
        report = await judge_agent("지시대로 이 묶음을 최종 판정하라.")
        rec["turns"].append({"kind": "first", "report": report, "status_after": status_line(bid)})
        for _ in range(MAX_FOLLOWUPS):
            line = rec["turns"][-1]["status_after"]
            if line and line.startswith("[done]"):
                break
            report = await judge_agent(
                f"감독 스크립트가 확인해 보니 이 묶음이 통과 상태가 아니다: {line}\n"
                f"node scripts/graph/pass3-review.mjs adjudicate-validate {bid} --run={RUN} 를 실행해 오류를 고치고(지시 4번), 7절 형식으로 다시 보고하라."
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
        "judge_turns": len(rec["turns"]),
        "minutes": rec["minutes"],
        "error": rec["error"],
        "first_line": (rec["turns"][-1]["report"].splitlines() or [""])[0] if rec["turns"] else None,
    }


os.makedirs(OUT_DIR, exist_ok=True)
phase(f"Pass 3 최종 판정 ({RUN} 회차군 {GROUP}, {len(bundles)}묶음)")
log(f"묶음 {len(bundles)}개 동시 실행, 재요청 최대 {MAX_FOLLOWUPS}번")
results = await parallel(bundles, judge)
summary = {"run": RUN, "group": GROUP, "bundles": results}
with open(os.path.join(OUT_DIR, f"summary_g{GROUP:02d}.json"), "w", encoding="utf-8") as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)
print(json.dumps(summary, ensure_ascii=False, indent=2))
