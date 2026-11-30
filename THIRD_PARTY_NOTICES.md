# Third-party notices

Lighthouse UI original code (the demo, the Lighthouse theme token values, the agent instructions, and this documentation) is under the MIT license in `LICENSE`.

The files in `src/components/ui`, `src/components/theme-provider.tsx`, and `src/lib/utils.ts` are copied from [shadcn/ui](https://ui.shadcn.com) and stay under the shadcn MIT license below. They are not a locked package. Edit them in this repo.

Those components sit on [Base UI](https://base-ui.com) primitives (`@base-ui/react`). Icons come from [Lucide](https://lucide.dev). Class variants use [cva](https://cva.style). `cn` comes from the shadcn `cn` package.

## shadcn/ui

Source: https://github.com/shadcn-ui/ui
License: MIT
Copyright (c) 2023 shadcn

Applies to the copied component source in this repository.

```
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## cn

Source: https://github.com/shadcn-ui/cn
License: MIT
Copyright (c) 2026 shadcn

The `cn` helper is an npm dependency. `src/lib/utils.ts` re-exports it.

## Base UI

Source: https://base-ui.com
Package: `@base-ui/react`
License: MIT
Copyright (c) 2019 Material-UI SAS

Base UI is the accessible primitive layer under the shadcn components in this repo (dialogs, menus, selects, checkboxes, and the rest). It is installed as a dependency. The full license ships with the package.

## Lucide

Source: https://lucide.dev
Package: `lucide-react`
License: ISC
Copyright (c) 2026 Lucide Icons and Contributors

## class-variance-authority

Source: https://github.com/joe-bell/cva
Package: `class-variance-authority`
License: Apache-2.0
Copyright Joe Bell

The full Apache License 2.0 text ships with the installed package.

## Fonts

Body text uses [Source Sans 3](https://github.com/adobe-fonts/source-sans) by Adobe, shipped through `@fontsource-variable/source-sans-3`.
Headings use [Fraunces](https://github.com/undercasetype/Fraunces) by Undercase Type, shipped through `@fontsource-variable/fraunces`.

Both typefaces are licensed under the SIL Open Font License, Version 1.1. The license text ships with each font package. The font files are dependencies, not copied into this git tree.

## Tailwind CSS

Source: https://tailwindcss.com
License: MIT

Used as the styling engine. Not modified and not vendored beyond the npm dependency.
