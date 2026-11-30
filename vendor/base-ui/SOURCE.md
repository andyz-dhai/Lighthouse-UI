# Base UI source

Component source from the official repository, not the published package alone.

- Site: https://base-ui.com
- Repository: https://github.com/mui/base-ui
- Commit: `00017914e6e1829d1141f1b5a2d55798087c5f50` (2026-11-30)
- License: MIT, Copyright (c) 2019 Material-UI SAS. See `LICENSE`.

`react/src/<component>/` is `packages/react/src/<component>/` upstream. Each folder is one component (implementation and its tests). `react.package.json` is the `@base-ui/react` package manifest, including the export map from `@base-ui/react/<name>` to `./src/<name>`.

`utils/src/` is `packages/utils/src/` upstream (`@base-ui/utils`). Component files import it. `utils/package.json` is that package's manifest.

Docs, the playground, and the examples app were not copied. This tree is the component source.

## Component folders

- `react/src/accordion/`
- `react/src/alert-dialog/`
- `react/src/autocomplete/`
- `react/src/avatar/`
- `react/src/button/`
- `react/src/checkbox/`
- `react/src/checkbox-group/`
- `react/src/collapsible/`
- `react/src/combobox/`
- `react/src/context-menu/`
- `react/src/csp-provider/`
- `react/src/dialog/`
- `react/src/direction-provider/`
- `react/src/drawer/`
- `react/src/field/`
- `react/src/fieldset/`
- `react/src/filter-dropdown/`
- `react/src/form/`
- `react/src/input/`
- `react/src/internals/`
- `react/src/menu/`
- `react/src/menubar/`
- `react/src/merge-props/`
- `react/src/meter/`
- `react/src/navigation-menu/`
- `react/src/number-field/`
- `react/src/otp-field/`
- `react/src/popover/`
- `react/src/preview-card/`
- `react/src/progress/`
- `react/src/radio/`
- `react/src/radio-group/`
- `react/src/scroll-area/`
- `react/src/select/`
- `react/src/separator/`
- `react/src/slider/`
- `react/src/switch/`
- `react/src/tabs/`
- `react/src/toast/`
- `react/src/toggle/`
- `react/src/toggle-group/`
- `react/src/toolbar/`
- `react/src/tooltip/`
- `react/src/types/`
- `react/src/unstable-use-media-query/`
- `react/src/use-render/`
- `react/src/utils/`
