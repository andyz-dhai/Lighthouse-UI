# shadcn/ui source

Copied from the official registry with the shadcn CLI (`npx shadcn@latest add --all`) on 2026-11-30.

- Site: https://ui.shadcn.com
- Registry index: https://ui.shadcn.com/r/index.json
- Style: `base-nova` (shadcn/ui components on Base UI)
- License: MIT, Copyright (c) 2023 shadcn. See `LICENSE.md`.

These are the component files the CLI copies into an app. They are not a demo. In a consuming project, `@/components/ui/<file>` means `src/components/ui/<file>`, `@/hooks/<file>` means `src/hooks/<file>`, and `@/lib/<file>` means `src/lib/<file>`. In this repo those same files live here:

| CLI path | This folder |
| --- | --- |
| `src/components/ui/` | `vendor/shadcn/ui/` |
| `src/hooks/` | `vendor/shadcn/hooks/` |
| `src/lib/` | `vendor/shadcn/lib/` |

The registry index lists `form`, and the item at `https://ui.shadcn.com/r/styles/base-nova/form.json` contains no files. Nothing was invented to fill that gap.

`ui/command.tsx` imports `cmdk`. `ui/input-otp.tsx` imports `input-otp`. `ui/sonner.tsx` imports `sonner`. Those packages are not copied here. Toast behavior itself is in `vendor/sonner`. Drawer behavior is the Base UI drawer in `vendor/base-ui/react/src/drawer`, which is what `ui/drawer.tsx` imports.

## Components

- `ui/accordion.tsx`
- `ui/alert-dialog.tsx`
- `ui/alert.tsx`
- `ui/aspect-ratio.tsx`
- `ui/attachment.tsx`
- `ui/avatar.tsx`
- `ui/badge.tsx`
- `ui/breadcrumb.tsx`
- `ui/bubble.tsx`
- `ui/button-group.tsx`
- `ui/button.tsx`
- `ui/calendar.tsx`
- `ui/card.tsx`
- `ui/carousel.tsx`
- `ui/chart.tsx`
- `ui/checkbox.tsx`
- `ui/code-block.tsx`
- `ui/collapsible.tsx`
- `ui/combobox.tsx`
- `ui/command.tsx`
- `ui/context-menu.tsx`
- `ui/dialog.tsx`
- `ui/direction.tsx`
- `ui/drawer.tsx`
- `ui/dropdown-menu.tsx`
- `ui/empty.tsx`
- `ui/field.tsx`
- `ui/hover-card.tsx`
- `ui/input-group.tsx`
- `ui/input-otp.tsx`
- `ui/input.tsx`
- `ui/item.tsx`
- `ui/kbd.tsx`
- `ui/label.tsx`
- `ui/marker.tsx`
- `ui/menubar.tsx`
- `ui/message-scroller.tsx`
- `ui/message.tsx`
- `ui/native-select.tsx`
- `ui/navigation-menu.tsx`
- `ui/pagination.tsx`
- `ui/popover.tsx`
- `ui/progress.tsx`
- `ui/questionnaire.tsx`
- `ui/radio-group.tsx`
- `ui/resizable.tsx`
- `ui/scroll-area.tsx`
- `ui/select.tsx`
- `ui/separator.tsx`
- `ui/sheet.tsx`
- `ui/sidebar.tsx`
- `ui/skeleton.tsx`
- `ui/slider.tsx`
- `ui/sonner.tsx`
- `ui/spinner.tsx`
- `ui/switch.tsx`
- `ui/table.tsx`
- `ui/tabs.tsx`
- `ui/textarea.tsx`
- `ui/toast.tsx`
- `ui/toggle-group.tsx`
- `ui/toggle.tsx`
- `ui/tooltip.tsx`
- `ui/trace.tsx`

## Hooks and lib installed with those components

- `hooks/use-highlighted-code.ts`
- `hooks/use-mobile.ts`
- `lib/highlighter.tsx`
- `lib/utils.ts`
