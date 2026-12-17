# Claude Code

With a Workflow tool that accepts a JS file path, call the three files under `fluxos/` directly. Use the loaded skill's absolute path as `skill_dir` and the absolute run directory as `dir`. These files use Claude Code's workflow runtime. Where Workflow or path-based execution is unavailable, use the native Agent tool with the [dispatch plan](generic.md). Read that plan also for artifact checks, partial failures and corpus-only runs.

Pass `args` as an object. All three scripts accept optional `modelos` with keys `busca`, `extracao`, `verificacao` and `julgamento`. Omitted keys inherit the configured model. Only send model identifiers that the user selected and the runtime accepts.

| Script passed as scriptPath | Arguments in addition to dir and skill_dir |
| --- | --- |
| `fluxos/dr-experts.js` | `idiomas` (selected language tags). Run when mapping experts. Read the ranked `experts.json` to form groups. |
| `fluxos/dr-familia.js` | `familia` (`academica`, `web`, `experts`), `rodada`, `idiomas`, `dividir_idiomas`. For academic/web, `angulos: [{id, descricao}]`. For experts, `grupos_experts: [[name, ...], ...]` and `max_videos_por_grupo` (omit or 0 = video off, the default; set it only when the briefing enables video). In report mode include the brief's `max_itens`. |
| `fluxos/dr-sintese.js` | `rodada`, `modo` (`relatorio` or `censo`), `etapas` (selected from `verificar`, `adversarial`, `critico`, `escrever`), `lotes` (ordered arrays of candidate IDs), `n_adversarios`. |

For example, to search one web angle, replace the paths in this Workflow tool input:

```json
{"scriptPath":"/path/to/extensive-research/fluxos/dr-familia.js","args":{"dir":"/path/to/run","skill_dir":"/path/to/extensive-research","familia":"web","rodada":1,"idiomas":["en"],"dividir_idiomas":false,"angulos":[{"id":"a1","descricao":"Official project documentation"}],"max_itens":10}}
```

Each workflow fans out internally. If the host cannot enforce the user's concurrency or model budget across those calls, use the generic dispatch plan in bounded waves. Otherwise dispatch a search workflow per active family. Wait for all search workers and any caption workers. Run `consolidar.py juntar` from the parent as in the dispatch plan, preserving the returned batch order. Call synthesis by phase when artifact validation is needed between stages. Skip `verificar` and `adversarial` on an empty batch list. On a partially completed or interrupted run, use the same script, argument object and previous run ID when the runtime supports resume. Validate disk outputs even when a workflow reports success. If a replay cannot recover a task, use the dispatch plan to repair it by its original ID. [Claude Code workflow execution and recovery](https://code.claude.com/docs/en/workflows)
