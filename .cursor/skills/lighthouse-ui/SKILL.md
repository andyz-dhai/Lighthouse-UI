---
name: lighthouse-ui
description: Read Lighthouse UI's vendored shadcn, Base UI, and Sonner source before building interface. Use when adding UI, forms, dialogs, menus, or toasts, and when tempted to invent a component or copy one from Figma or another UI site.
---

# Lighthouse UI

The source of truth is `vendor/`. Read `AGENTS.md` for the map.

## Rules

1. Styled components are `vendor/shadcn/ui/<name>.tsx`. `@/components/ui/<name>` in those files means that path.
2. Unstyled primitive behavior is `vendor/base-ui/react/src/<name>/`. `@base-ui/react/<name>` means that folder.
3. Toasts are Sonner. Read `vendor/sonner/src` before writing any toast. The shadcn mount is `vendor/shadcn/ui/sonner.tsx`.
4. Do not invent components, and do not copy them from Figma, Beautiful UI, RareUI, Magic UI, Aceternity UI, or 21st.dev.
5. Do not add a demo or catalog page to this repo. This tree is source to read, not a showcase.
