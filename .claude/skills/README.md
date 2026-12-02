# Project skills

Claude Code loads every `<name>/SKILL.md` in this folder, in local and cloud
sessions alike. These two are vendored copies of open-source skills (MIT).
Each keeps its upstream `LICENSE` and a note at the top of its `SKILL.md` on
what was left out and how it applies to this project.

| Folder                   | Upstream                                                                                 | Commit    | Left out                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------- |
| `ui-ux-pro-max/`         | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) `.claude/skills/ui-ux-pro-max` | `1edeab8` | `scripts/tests/`                                          |
| `design-taste-frontend/` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) `skills/taste-skill`     | `952435f` | `assets/` (38 MB kit), every script but `copy-lint.mjs`, the Stop hook |

To update one, copy the same paths from a newer upstream commit, re-apply the
note at the top of its `SKILL.md`, and change the commit above.
