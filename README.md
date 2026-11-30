# Lighthouse UI

Lighthouse UI is a small base component library. The component source lives in this repository, so a coding agent can see what a button, field, dialog, or menu looks like and reuse it, instead of inventing one from Figma or from another UI site.

The components are [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com) primitives. The theme is not the default shadcn look: corners are tight, headings are Fraunces, body text is Source Sans 3, and the palette is ink navy, warm paper, and a lamp amber accent. Light and dark both use those tokens.

## Install and run the demo

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). The page is a catalog of every base component, with a light/dark switch. Press `d` to toggle the theme from the keyboard.

Other scripts:

```bash
npm run build      # typecheck and production build
npm run typecheck  # tsc only
npm run lint       # eslint
npm run preview    # serve the production build
```

## Use the components

Import from `src/components/ui`. The path alias `@` points at `src`.

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function StationName() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="station">Station name</Label>
      <Input id="station" placeholder="Cape Elizabeth" />
      <Button>Save watch</Button>
    </div>
  )
}
```

| Component | File | Use it for |
| --- | --- | --- |
| Button | `button.tsx` | Actions |
| Input | `input.tsx` | One line of text |
| Textarea | `textarea.tsx` | More than one line |
| Label | `label.tsx` | Naming a control |
| Checkbox | `checkbox.tsx` | An independent on/off choice |
| Radio group | `radio-group.tsx` | One choice in a set |
| Switch | `switch.tsx` | A setting that applies immediately |
| Select | `select.tsx` | A closed list of options |
| Dialog | `dialog.tsx` | A modal task |
| Dropdown menu | `dropdown-menu.tsx` | A menu of actions |
| Tabs | `tabs.tsx` | Panels in the same space |
| Popover | `popover.tsx` | A small panel anchored to a control |
| Tooltip | `tooltip.tsx` | A short hint |
| Card | `card.tsx` | A grouped block of content |
| Badge | `badge.tsx` | A status label |
| Avatar | `avatar.tsx` | A person or station mark |
| Separator | `separator.tsx` | A divider |
| Alert | `alert.tsx` | A message that stays on the page |
| Accordion | `accordion.tsx` | Stacked disclosures |

`src/demo/catalog.tsx` renders each of these. Wrap the tree in `TooltipProvider` from `@/components/ui/tooltip` if you use tooltips. The demo already does that in `src/main.tsx`.

Theme tokens are CSS variables in `src/index.css` (`--background`, `--foreground`, `--primary`, `--radius`, and the rest). Use the Tailwind utilities that read them (`bg-background`, `text-foreground`, `bg-primary`, `border-border`). Light and dark are the `light` and `dark` classes on `<html>`.

## Add another shadcn component

This kit is meant to stay a base set. When a real screen needs another shadcn primitive, copy it in with the CLI so the source stays in the repo:

```bash
npx shadcn@latest add <component>
```

`components.json` is set to the `base-nova` style, which means new components are generated for Base UI. Do not re-run init in a way that overwrites `src/index.css`. The Lighthouse colors, radius, and fonts are the point of the theme.

## For coding agents

`AGENTS.md` tells Codex to treat `src/components/ui` as the source of truth and not to generate components from Figma or from other UI reference sites. The same rules are in `.cursor/skills/lighthouse-ui/SKILL.md`.

## Licenses

Original Lighthouse UI code (the demo, the theme values, and these docs) is MIT. See `LICENSE`.

Copied shadcn/ui component source stays under the shadcn MIT license. Base UI, Lucide, cva, the `cn` helper, Tailwind, Fraunces, and Source Sans 3 are attributed in `THIRD_PARTY_NOTICES.md`.
