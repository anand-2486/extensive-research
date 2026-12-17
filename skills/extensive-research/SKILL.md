---
name: extensive-research
description: Multi-agent deep research with independent verification. Use when the user wants a question answered with source-linked, independently verified claims (report mode) or a defined universe enumerated one row per entity (census mode), or wants to resume a saved research run.
license: Apache-2.0
compatibility: Requires Python 3.10+, file write access and web or source access. Independent verification needs subagents or a second context. yt-dlp is optional (video captions). fluxos/*.js need the Claude Code Workflow tool.
metadata:
  version: "0.1.0"
  repository: https://github.com/gsouza0/extensive-research
---

# Extensive Research

Answer a question with source-linked claims (**report**) or enumerate a defined universe with one row per entity (**census**). Researchers collect candidates, separate reviewers check the sources, adversarial reviewers look for counterevidence, and a critic directs additional rounds toward open questions. Keep large intermediate files on disk and return short summaries to the orchestrator.

## Help, start or resume

- **Help** (`help`, `ajuda`, no topic, or a question about what the skill does). Use the [briefing guide](references/briefing.md) to explain modes, all three efforts, approximate cost, parameters, example invocations and outputs in the user's language. Answer a specific configuration question directly. End the help interaction before creating files, searching or dispatching agents.
- **Start.** Use the [briefing guide](references/briefing.md) to propose the question or census criteria, active sources, languages, effort, limits and output directory. Identify available search, file, Python and delegation capabilities. If independent contexts are unavailable, offer the accurately labeled fallback below. Present the brief and begin after the user confirms the proposed run, including its use of subagents when available.
- **Resume** (`resume` or `continuar`, then a slug or directory). Reopen the saved run using the recovery procedure below. Summarize progress, unfinished phases and gaps. Confirm the planned continuation with the user.

## Set up the run

Resolve the skill directory from the installed location of this file. Resolve the chosen run directory from the user's working directory. Pass both as absolute paths to workers. For a new run, use an empty or fresh directory, write the agreed settings and search angles to `briefing.md`, and create `brutos/`, `verificacao/` and `transcricoes/`. Store the chosen mode as `relatorio` for report or `censo` for census. Portuguese schema keys and filenames stay stable across languages. Write user-facing content in the language chosen in the briefing.

Read the adapter for the active harness: [Claude Code](adaptadores/claude-code.md), [Codex](adaptadores/codex.md), [OpenCode](adaptadores/opencode.md) or [other harness](adaptadores/generic.md). The public research families are `academica`, `web` and `experts`. Use the harness's available models and source access. A verifier needs a fresh context distinct from the finder, even when workers run sequentially. When a harness has only one context and the user accepts that limitation, identify the review as **same-context review** in the brief, report and handoff.

## Research and verify

1. **Map experts** if that family is active. Discover and curate experts with their evidence of relevance. Include user nominations for assessment. Group the ranked names in groups of 3–4 within the agreed effort. Record which names fall outside the budget.
2. **Search round N**, starting at 1. Assign academic and web workers distinct angle IDs (`a1`, `a2`, …) and expert workers distinct groups. Split searches by language according to the effort table. For later rounds, assign only the previous critic's gaps, with unique IDs such as `r2l1`. Route expert-related gaps to the web worker with the relevant expert names when web is enabled. Honor the agreed source scope if a gap cannot be routed. Workers read their role and [wire format](papeis/_formato.md), open sources and write distinct raw files. Wait for all dispatched workers before consolidating. Video captions are off unless the user enabled them in the brief. Record missing files, unavailable transcripts and source-access failures.
3. **Consolidate** using the following command with the saved mode, round and batch size. An agreed previously-seen list adds `--ja-vistos FILE --ja-vistos-modo marcar|excluir` (mark or exclude). Keep the emitted `invalidos`, novelty and original ordered batches from `lotes-r<N>.json`. The script assigns stable IDs and batches new or changed evidence.

   ```sh
   python3 "$skill_dir/scripts/consolidar.py" juntar --dir "$run_dir" --rodada "$round" --modo "$mode" --lote "$batch_size"
   ```

4. **Verify, challenge, assess coverage.** Assign one independent verifier per original batch, then adversarial reviewers over the verified evidence. Check that every batch file covers its assigned IDs. Retry missing work using its original round and batch index. Skip verification and adversarial tasks for an empty batch list. Standard and exhaustive runs use a critic after each round, including the final one. The critic records actionable gaps in `lacunas-r<N>.json`. Quick runs omit the critic by default and report saturation as unassessed. Summarize progress and any failures in the user's language.
5. **Stop or continue.** Standard permits one targeted follow-up round. Exhaustive permits up to four rounds total and requires explicit selection. Stop earlier when no actionable gaps remain or the agreed limit is reached. `novidade` is the fraction of new source URLs in a report or new entity keys in a census relative to earlier rounds. The critic may declare saturation only when novelty is below 0.10 and no material gap remains. An inaccessible source or an empty failed search is a coverage limitation.

Record completed phases, pending assignments with their output paths, round number and remaining budget in a short progress section of `briefing.md`. For journaled workflows also record the workflow invocation ID and arguments needed for retry. The consolidator owns `estado.json` and the batch lists.

## Deliver and resume

Have the synthesis worker run `python3 "$skill_dir/scripts/consolidar.py" aplicar --dir "$run_dir" --modo "$mode"` and write the final report from all rounds. Open `relatorio.md`, `fontes.md`, `canais.md` and `claims.json` or both `linhas.json` and `linhas.csv`. Verify that conclusions cite eligible final items and that counts, failed coverage and statuses agree. Report an empty supported result explicitly when applicable. Record completion in the progress section and set `concluida` to today's date in `estado.json`, preserving its other fields. Return the run path, answer, status counts, novelty, saturation decision or “unassessed”, remaining gaps and material failures.

On resume, inspect the brief, progress, raw files, ordered batches, verifier/adversarial results, critic files and final outputs. `estado.json.rodadas` records **consolidated** rounds. A listed round may still need verification, critique or writing. Resume the earliest unfinished phase. Recover a partially completed search before consolidation. Once verification has started, keep original IDs and batch assignments. Resume a journaled run with the same arguments or retry a missing task under its original output name. Reuse valid results and rerun downstream stages that depended on a repaired batch. For an already delivered run the user wants to extend, first assess gaps if no critic file exists. By default, run one additional targeted round if gaps exist, within the agreed budget and four-round exhaustive ceiling. Refresh final outputs and completion date after any extension.
