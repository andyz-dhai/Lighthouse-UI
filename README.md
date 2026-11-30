# Lighthouse UI

Local source for the component libraries Codex should read when building UI. This repository is not a demo site.

## Folders

| Folder | What it is |
| --- | --- |
| `vendor/shadcn/` | Every shadcn/ui component the official `base-nova` registry ships, copied with `shadcn add --all`. Styled components live in `ui/`. |
| `vendor/base-ui/` | Base UI component folders from `packages/react/src`, plus the `@base-ui/utils` source those components import. |
| `vendor/sonner/` | Sonner toast library source (`src/index.tsx`, state, types, and styles). |

Each folder has a `SOURCE.md` and the upstream license beside the files. Provenance and copyright are also summarized in `THIRD_PARTY_NOTICES.md`.

## How Codex should use this

Open the folder for the library instead of inventing a component or copying one from Figma or another UI site.

- Need a styled component (button, dialog, select, sidebar, and the rest of the shadcn set): start at `vendor/shadcn/ui/<name>.tsx`. The import `@/components/ui/<name>` in those files means that same file.
- Need the unstyled behavior under those components (focus, keyboard, popups): open `vendor/base-ui/react/src/<name>/`. The package export `@base-ui/react/<name>` maps to that folder. See `vendor/base-ui/react.package.json`.
- Need toasts: read `vendor/sonner/src` for how Sonner works, and `vendor/shadcn/ui/sonner.tsx` for the shadcn wrapper that renders `<Toaster />`.

`AGENTS.md` is the instruction file for Codex. The same rules are in `.cursor/skills/lighthouse-ui/SKILL.md`.

## Licenses

Files under `vendor/` stay under their upstream licenses. Notes in this repository (`README.md`, `AGENTS.md`, and the skill) are MIT. See `LICENSE`.
