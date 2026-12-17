# Extensive Research

Multi-agent deep research with independent verification, packaged as an [Agent Skill](https://agentskills.io) for Claude Code, OpenAI Codex, OpenCode and any harness that can read files.

*Leia em [português](README.pt-BR.md).*

The skill answers a question with source-linked claims (**report** mode) or enumerates a defined universe with one row per entity (**census** mode). Researcher agents collect candidates. Separate verifier agents open each source and check it, adversarial reviewers look for counterevidence, and a critic sends extra rounds after the gaps that remain. The final report says what was confirmed, where sources disagree and which gaps are still open. Every run is saved to disk, so you can resume it in another session.

> **Cost warning.** One run spawns many agent calls: about 10 at quick effort, 25–40 at standard effort and possibly more than 100 at exhaustive effort. The agent shows the estimate in the brief and waits for your confirmation before searching.

## Install

### Claude Code (plugin)

```text
/plugin marketplace add gsouza0/extensive-research
/plugin install extensive-research@gsouza0
```

Installed as a plugin, the skill is invoked as `/extensive-research:extensive-research`. If you have no SSH key on GitHub, set `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` before adding the marketplace.

### Claude Code, Codex and OpenCode (symlink to a clone)

```sh
git clone https://github.com/gsouza0/extensive-research.git
cd extensive-research
mkdir -p "$HOME/.agents/skills" "$HOME/.claude/skills"
ln -s "$PWD/skills/extensive-research" "$HOME/.agents/skills/extensive-research"
ln -s "$PWD/skills/extensive-research" "$HOME/.claude/skills/extensive-research"
```

Codex and OpenCode read `~/.agents/skills`; Claude Code and OpenCode read `~/.claude/skills`. Keep the clone where it is and update it with `git pull --ff-only`. Start a new session after installing.

### Without git

Download the release ZIP and copy the whole `skills/extensive-research` folder into `~/.agents/skills/` or `~/.claude/skills/` (on Windows, `%USERPROFILE%\.agents\skills\` or `%USERPROFILE%\.claude\skills\`). The folder must stay complete, including `scripts/` and `fluxos/`.

Docs: [Claude Code skills](https://code.claude.com/docs/en/skills) · [Claude Code plugins](https://code.claude.com/docs/en/plugins) · [Codex skills](https://developers.openai.com/codex/skills/) · [OpenCode skills](https://opencode.ai/docs/skills/)

## First use

| Client | Open the help in chat |
|---|---|
| Claude Code (symlink) | `/extensive-research help` |
| Claude Code (plugin) | `/extensive-research:extensive-research help` |
| Codex | `$extensive-research help` |
| OpenCode | `Load the extensive-research skill and show its help.` |
| Other harness with file access | `Read skills/extensive-research/SKILL.md and show the help.` |

The help works before any search. To try both modes:

- **Report.** "Use extensive-research in report mode, quick effort. How does RFC 8259 guide JSON encoding between systems?"
- **Census.** "Use extensive-research in census mode. Catalogue the Python 3.11 standard-library modules that read JSON or TOML. Include format, read, write and official documentation."
- **Resume.** "Use extensive-research resume research/python-formats." The agent reads the files, tells you where the run stopped and proposes how to continue.

| Effort | When to choose it | Estimate per run |
|---|---|---|
| Quick | A narrow question or a first test | One round, about 10 agent calls |
| Standard (default) | Include experts and chase relevant gaps | Up to two rounds, about 25–40 calls |
| Exhaustive (explicit request) | Broad coverage, many angles, searches split by language | Up to four rounds, can exceed 100 calls |

Before starting, the agent proposes a brief. You adjust the question or census universe, criteria, columns, sources, languages, time window, run limits and output folder. Full limits and estimates are in the [briefing guide](skills/extensive-research/references/briefing.md).

## Outputs

In `research/<topic>/`, open `relatorio.md` for the answer, `fontes.md` for the references and `canais.md` for coverage. Report mode also writes `claims.json`; census mode writes `linhas.csv` and `linhas.json`. The folder also holds the brief, the round files and the verdicts needed to resume. See [examples of the outputs](examples.md).

**Real run:** [spaced practice for foreign-language vocabulary](examples/spaced-practice-vocabulary/relatorio.md), a quick-effort report with 37 candidate claims from 4 search workers, independent verification in 2 batches and 1 adversarial review: 26 confirmed and 10 plausible claims in the final report. The [folder](examples/spaced-practice-vocabulary) holds every intermediate file, from the brief and raw findings to the verdicts.

User-facing content is written in the language you choose in the brief. Internal file names, folder names and JSON keys are in Portuguese and stay stable across languages:

| Name | Meaning |
|---|---|
| `relatorio.md` / `fontes.md` / `canais.md` | report / sources / coverage by channel |
| `linhas.csv`, `linhas.json` | census rows |
| `brutos/`, `verificacao/`, `transcricoes/` | raw findings / verification verdicts / transcripts |
| `papeis/`, `fluxos/`, `adaptadores/` | worker roles / Claude Code workflows / harness adapters |
| `relatorio`, `censo` | report mode, census mode |
| `afirmacao`, `fontes`, `veredito`, `rodada` | claim, sources, verdict, round |

## Requirements

- Python 3.10 or later (standard library only).
- A client that can read the sources you authorize, write to the output folder and run Python.
- Independent verification uses a second context (subagents). If the client offers only one context, the skill says so in the brief and labels the review as same-context.
- Optional: [`yt-dlp`](https://github.com/yt-dlp/yt-dlp) for video captions in the experts family. Video is **off by default**; enable it in the brief only where downloading captions is allowed by the platform's terms.
- `fluxos/*.js` are scripts for the Claude Code Workflow tool. Other harnesses follow the [adapters](skills/extensive-research/adaptadores).

## Responsible use

You choose the models, providers and sources for each run, and you are responsible for respecting the terms of use of the sites and services the agents read. The verification steps reduce errors but do not remove them: check the cited sources before relying on a conclusion.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

Copyright 2026 gsouza0 and contributors. Licensed under the [Apache License 2.0](LICENSE).
