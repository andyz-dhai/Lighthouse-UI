# Lighthouse UI

This repo is source Codex can open. It is not a component demo and not a place to design a new kit.

Use the vendored folders as the source of truth. Do not invent a component, and do not generate one from Figma, screenshots, Beautiful UI, RareUI, Magic UI, Aceternity UI, 21st.dev, or any other UI reference site.

## Where to read

| Task | Open this | Why |
| --- | --- | --- |
| Styled app components (button, input, dialog, menu, tabs, sidebar, field, and the rest of the shadcn set) | `vendor/shadcn/ui/<name>.tsx` | Official shadcn registry source, copied into the repo. The full file list is `vendor/shadcn/SOURCE.md`. |
| Hooks and helpers that those files import | `vendor/shadcn/hooks/`, `vendor/shadcn/lib/` | Installed with the components. `@/hooks/use-mobile` is `vendor/shadcn/hooks/use-mobile.ts`. |
| Unstyled accessible behavior (focus, keyboard, popups, forms) | `vendor/base-ui/react/src/<name>/` | Official Base UI component folder. `@base-ui/react/<name>` points at that folder. |
| Shared Base UI helpers imported by those components | `vendor/base-ui/utils/src/` | Upstream `@base-ui/utils`. |
| Toasts | `vendor/sonner/src/index.tsx` and `vendor/sonner/src/state.ts` | Sonner is the toast implementation. `vendor/shadcn/ui/sonner.tsx` only mounts it. |

When a shadcn file imports `@/components/ui/button`, read `vendor/shadcn/ui/button.tsx`. When it imports `@base-ui/react/dialog`, read `vendor/base-ui/react/src/dialog/`.

## What not to add

Do not vendor or copy Beautiful UI, RareUI, Magic UI, Aceternity UI, 21st.dev, Vaul, NumberFlow, or Figma. Do not add a catalog, marketing page, or docs site to this repo.

`vendor/shadcn/ui/command.tsx` imports `cmdk`, and `ui/input-otp.tsx` imports `input-otp`. Those are dependencies of the shadcn files. Do not replace them with a handwritten menu or OTP input, and do not copy those libraries from somewhere else unless the task is specifically to vendor that package.

The shadcn registry lists `form` with no files. Do not create a substitute `form.tsx`. Use `vendor/shadcn/ui/field.tsx` and `vendor/base-ui/react/src/form/` for form structure.

## Building Andy's software

Copy the shadcn file you need into the app, or follow its imports. Keep Base UI and Sonner as the behavior underneath. Do not rewrite a component from memory when the file is already in `vendor/`.
