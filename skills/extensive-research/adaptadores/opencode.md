# OpenCode

Use the [dispatch plan](generic.md). Run from a primary agent with file writes and shell access. Launch a fresh built-in `general` child for each assignment using the subagent tool exposed by this OpenCode version (called `task` in older clients). Keep coordination in the parent. Wait for each phase to finish and validate the returned artifact paths. Use the default model or a user-selected available subagent profile. The package requires no custom profiles.

Use available web search for discovery and web fetch or a browser to read the actual sources. Apply the generic capability fallback if either is unavailable to the workers. Keep run files in a directory accessible to the session. A new chat can resume the same run from disk if close to context limits. [OpenCode agents](https://opencode.ai/docs/agents/) · [OpenCode tools](https://opencode.ai/docs/tools/)
