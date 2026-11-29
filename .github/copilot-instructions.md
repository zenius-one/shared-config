Shared Config holds the centralised TypeScript, oxlint and Prettier configs for Zenius repositories
(`tools/*`), in a pnpm + Turborepo monorepo.

Read `CLAUDE.md` and the `.ai/` directory before making changes; they are the source of truth for rules,
architecture and skills. Key points: configs stay product-agnostic, entry-point names are a public API, every
published change has a changeset.
