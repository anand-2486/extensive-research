# Contributing

Issues and pull requests are welcome, in English or Portuguese.

- **Bugs.** Open an issue with the client and model you used, the effort level, the command or prompt, and the relevant files from the run folder (`briefing.md`, `estado.json`, the failing round file). Remove anything private first.
- **Changes to prompts or roles** (`papeis/`, `SKILL.md`, `references/`). Explain the failure you observed and how the change fixes it. Keep schema keys and file names stable: runs saved by older versions must still resume.
- **Changes to scripts.** Keep `scripts/` on the Python standard library and compatible with Python 3.10. Run `python3 -m py_compile skills/extensive-research/scripts/*.py` before opening the pull request.
- **New harness adapters.** Add a file under `adaptadores/` and link it from `SKILL.md`.

By contributing you agree that your contribution is licensed under the Apache License 2.0.
