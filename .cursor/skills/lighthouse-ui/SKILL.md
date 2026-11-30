---
name: lighthouse-ui
description: Use the Lighthouse UI base components already in this repo. Use when building interface, forms, dialogs, menus, or any visual component, and when tempted to invent a component or copy one from Figma or another UI site.
---

# Lighthouse UI

The components in `src/components/ui` are the source of truth. Read `AGENTS.md` for the full map.

## Rules

1. Import the existing component. Do not generate a new button, input, textarea, label, checkbox, radio group, switch, select, dialog, dropdown menu, tabs, popover, tooltip, card, badge, avatar, separator, alert, or accordion.
2. Do not create components from Figma, screenshots, or other UI reference sites. Do not fetch or copy Beautiful UI, RareUI, Magic UI, Aceternity UI, or 21st.dev.
3. If a shadcn base component is missing, add it with `npx shadcn@latest add <component>` so the source is copied into `src/components/ui`. This repo is on Base UI (`base-nova`).
4. Keep the theme in `src/index.css`: tight radius, Fraunces headings, Source Sans 3 body, ink navy, paper neutrals, amber accent. Do not restore default shadcn gray, Geist, or the default radius.
5. Look at `src/demo/catalog.tsx` for the shape of each component before using it.

## Imports

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
```
