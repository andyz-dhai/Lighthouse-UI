# Third-party notices

The trees under `vendor/` are upstream source. Each tree keeps its own license. Notes written for this repo (`README.md`, `AGENTS.md`, `.cursor/skills/`) are MIT under `LICENSE`.

## shadcn/ui

- Location: `vendor/shadcn/`
- Source: https://ui.shadcn.com
- License file: `vendor/shadcn/LICENSE.md`
- License: MIT
- Copyright (c) 2023 shadcn

The files are the registry components copied by the shadcn CLI. See `vendor/shadcn/SOURCE.md`.

## Base UI

- Location: `vendor/base-ui/`
- Source: https://github.com/mui/base-ui at `00017914e6e1829d1141f1b5a2d55798087c5f50`
- Site: https://base-ui.com
- License file: `vendor/base-ui/LICENSE`
- License: MIT
- Copyright (c) 2019 Material-UI SAS

`react/src` is the `@base-ui/react` component source. `utils/src` is `@base-ui/utils`.

## Sonner

- Location: `vendor/sonner/`
- Source: https://github.com/emilkowalski/sonner at `8e4662b39255120b62138312058f5d77c0139a5e`
- Site: https://sonner.emilkowal.ski
- License file: `vendor/sonner/LICENSE.md`
- License: MIT
- Copyright (c) 2023 Emil Kowalski

## Packages the shadcn files import, but which are not copied here

Some copied shadcn files import other packages by name (`cmdk` in `command.tsx`, `input-otp` in `input-otp.tsx`, `sonner` in `sonner.tsx`, plus React, `cn`, `class-variance-authority`, `lucide-react`, and a few others named in those files). Sonner's own source is vendored. The other packages are not. Their licenses apply if you install them in an app. They were not republished in this repo.
