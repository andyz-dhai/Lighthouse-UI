# Lighthouse UI agent instructions

This repo is the base component library for Codex and other coding agents. The source of truth is the components already in `src/components/ui`.

## Use the components in this repo

When the interface needs a button, input, textarea, label, checkbox, radio group, switch, select, dialog, dropdown menu, tabs, popover, tooltip, card, badge, avatar, separator, alert, or accordion, import the one in `src/components/ui`. Do not generate a replacement.

| Need | Import | Why |
| --- | --- | --- |
| Button | `@/components/ui/button` | Shared action styles and states already exist. |
| Text field | `@/components/ui/input` | One-line entry, already themed. |
| Multi-line field | `@/components/ui/textarea` | Same field language as Input. |
| Control name | `@/components/ui/label` | Connects text to the control. |
| Independent on/off | `@/components/ui/checkbox` | Built on Base UI, so the checked state is accessible. |
| One choice in a set | `@/components/ui/radio-group` | The group keeps the options exclusive. |
| Immediate setting | `@/components/ui/switch` | For a preference that applies as it changes. |
| Closed option list | `@/components/ui/select` | Keyboard and popup behavior come from Base UI. |
| Modal task | `@/components/ui/dialog` | Focus trap and dismiss behavior are already handled. |
| Action menu | `@/components/ui/dropdown-menu` | Menu keyboard behavior is already handled. Put `DropdownMenuLabel` inside `DropdownMenuGroup`. |
| In-page panels | `@/components/ui/tabs` | Shared tab pattern, not a row of buttons. |
| Anchored panel | `@/components/ui/popover` | Small floating content tied to a control. |
| Short hint | `@/components/ui/tooltip` | A label, not a place for required instructions. |
| Grouped content | `@/components/ui/card` | The standard content block. |
| Status label | `@/components/ui/badge` | A label, not a button. |
| Person or station mark | `@/components/ui/avatar` | Image with a fallback. |
| Divider | `@/components/ui/separator` | A quiet rule between regions. |
| Persistent message | `@/components/ui/alert` | Stays on the page. |
| Stacked disclosures | `@/components/ui/accordion` | Several sections, opened in place. |

The catalog at `src/demo/catalog.tsx` shows each component. Run `npm run dev` and read that file before inventing a pattern.

## Do not invent components from reference sites

Do not create new base components from Figma, screenshots, or other UI libraries. Do not fetch, copy, or integrate Beautiful UI, RareUI, Magic UI, Aceternity UI, 21st.dev, or any other component marketplace. If a screen needs one of the pieces above, use the file in this repo.

## If a base component is missing

Add it from shadcn/ui so the source lands in `src/components/ui`:

```bash
npx shadcn@latest add <component>
```

This project uses the Base UI primitives shadcn expects (`components.json` style `base-nova`). Do not swap in a different primitive library, and do not hand-roll dialogs, menus, or selects.

After adding a component, keep the Lighthouse theme. Do not re-run `shadcn init` in a way that overwrites `src/index.css`.

## Theme

Color, radius, and type are the personality of the kit. They live in `src/index.css`.

- Tight radius (`--radius: 0.2rem`), not the default shadcn radius.
- Fraunces for headings, Source Sans 3 for body. Not Geist, not Inter.
- Ink navy, warm paper neutrals, and a lamp amber accent. Not the default gray scale.

Use the semantic tokens (`bg-background`, `text-foreground`, `bg-primary`, `border-border`). Do not hard-code a new palette beside them.

Light and dark are the `light` and `dark` classes on `<html>`. The demo toggles them through `ThemeProvider`.

## What this kit is not

Do not add toast, drawer, command-menu, or number-animation libraries unless a later task asks for them. Alerts, dialogs, popovers, and dropdowns in this kit cover the base cases those libraries are sometimes mistaken for.
