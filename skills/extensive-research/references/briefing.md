# Choose a research run

Respond in the user's language. A request can be ordinary prose or use the options below. These are instructions for the agent, not shell commands.

- `extensive-research help` explains the modes, effort, choices and outputs.
- `extensive-research mode=report effort=quick What evidence supports spaced practice for learning vocabulary?`
- `extensive-research mode=census effort=standard Catalogue open-source OCR libraries with Portuguese support. Include license, latest release and supporting URL.`
- `extensive-research resume ocr-libraries` continues from files in the run directory. A full directory path also works.

Accept Portuguese equivalents, including `ajuda`, `modo=relatorio|censo`, `nivel=rapido|padrao|exaustivo` and `continuar`.

## Choose the question and the deliverable

**Report** (default) answers a question with linked claims, confidence, disagreements and gaps. Suggest a precise question, intended audience and time frame. The outputs include `relatorio.md`, `claims.json`, a source list and a coverage summary.

**Census** inventories a defined universe. Agree on the entity, inclusion rule, columns and relevance criterion used to rank rows. Borderline matches stay visible with a reason or contestation. The outputs include a summary plus the full `linhas.csv` and `linhas.json`. For example, “Which methods help?” asks for a report. “List every eligible tool and its license” asks for a census.

## Choose the effort

Effort controls the amount of research. A user can choose models separately if the harness supports role-specific models.

| Default setting | Quick | Standard (default) | Exhaustive (explicit request) |
|---|---|---|---|
| Source families | Academic and web | Academic, web and experts | Academic, web and experts |
| Angles per academic or web family | 2 | 3–4 | 6–8 |
| Language assignment | Together | Together | One search task per angle and language |
| Expert groups (3–4 people per group) | None | 2–3 | 4–5 |
| Videos per expert group, only when the user enables video | None | Up to 3 | Up to 4 |
| Claims per search file in report mode | Up to 10 | Up to 20 | Up to 30 |
| IDs per verification batch | 20 | 12 | 8 |
| Adversarial reviewers per round with batches | 1 | Up to 2 | One per 3 batches, rounded up |
| Search rounds | 1 | Up to 2 | Up to 4 |
| Approximate agent calls across the run | Around 10 | Around 25–40 | Can exceed 100 |

Census searches return all matching rows found within the agreed scope. Number of batches grows with findings. Estimates cover calls across phases, including retries where needed. Cost and elapsed time depend on models, evidence volume, concurrency and provider limits. If the user specifies a firm ceiling on calls, reserve calls for verification and synthesis. If coverage and budget conflict, narrow the proposed scope or mark the run partial.

## Confirm the brief

Present one short proposal with reasonable defaults and invite corrections. The user can confirm the whole proposal in one reply. Carry forward choices already supplied. Expose these choices when asked for help, and surface the ones that affect the current run before starting.

| Choice | Proposed default and available changes |
|---|---|
| Scope and output | Report and standard effort. For a census, propose the universe, inclusion rule, columns and relevance ranking. |
| Search and output languages | Search English and the user's language, deduplicated. Write in the user's language. Both are configurable independently. Preserve quotes in the source language. |
| Time window | All dates. Flag evidence older than 24 months as older evidence. Let the user set a date cut-off or different freshness criterion. |
| Sources | Propose concrete, distinct angles for each active family. Experts include publications. Captioned video is off unless the user asks for it; it uses `yt-dlp` and the user is responsible for complying with the video platform's terms. Users can name experts, enable videos, exclude a family or limit sources to an approved corpus. Use only authorized sources and tools available for this run. |
| Resource limits | Show the effort estimate, active model profile or harness default, and expected rounds. Accept a lower round ceiling, concurrency limit, call budget or supported model choices. Explain any effect on verification or coverage. |
| Working files | Suggest a short slug and `./research/<slug>/` relative to the user's working directory. Allow a different output path. Reuse an existing run through `resume`. |
| Existing material | Optional seed sources, selection rules, output template, source catalog, or a list of previously seen items to mark or exclude. Use paths or public URLs the user provides. |

A brief might read: “I'll inventory OCR libraries that document Portuguese recognition. Each row will include library, license, latest release and the URL showing language support. I suggest quick effort, searching project documentation and papers in English and Portuguese, with Portuguese output in `research/ocr-libraries/`. That implies one round and roughly ten agent calls. Should I start with these settings?”
