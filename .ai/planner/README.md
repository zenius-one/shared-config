# Planner

The planner converts natural language into an execution plan. It never implements code.

Task types:

| Intent                    | Skill                                                        |
| ------------------------- | ------------------------------------------------------------ |
| Change an existing config | `skills/update-config.md`                                    |
| Add a new config package  | `skills/add-config.md`                                       |
| Bug in a config           | Reproduce in a consumer or a minimal fixture first, then fix |

For each task:

1. Identify the affected package (`tools/typescript-config`, `tools/oxlint-config`, `tools/prettier-config`).
2. Load the rules that apply.
3. Identify missing information and ask before implementing.
4. Execute the skill, then validate (`pnpm format:check && pnpm lint && pnpm check-types && pnpm build`).
