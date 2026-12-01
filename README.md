# GCGS Vocaloid Club — Material You homepage update

This update contains four files:

- `app/components/home-page.tsx`: Material 3 top app bar, desktop Navigation Rail, mobile Navigation Bar, scroll-aware active section, adaptive layout, and semantic typography.
- `app/components/singer-theme-selector.tsx`: keeps singer theme selection, light/dark/system mode, favorites, and reset. Removes the Palette Lab / 色彩实验室 interface and palette comparison grid.
- `app/lib/theme-engine.ts`: replaces the previous HSL approximation with the official Material Color Utilities HCT / Dynamic Color generator and checks on-colour pairs for WCAG AA (4.5:1).
- `app/globals.css.append.css`: append-only typography, state-layer, and button interaction styles. Do not replace `app/globals.css` with this patch.

## Apply

Run from the project root in PowerShell:

```powershell
npm install @material/material-color-utilities@0.4.0
Expand-Archive -Path .\material-you-homepage-update.zip -DestinationPath . -Force
Get-Content .\app\globals.css.append.css -Raw | Add-Content .\app\globals.css -Encoding utf8
```

Append the CSS patch only once. The archive replaces the three matching source files and adds `app/globals.css.append.css` as the patch source.

## Verify

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

The three TypeScript files passed a syntax check and a lightweight type-check with local module stubs. They have not yet been built against the full project dependency graph, so run the verification commands above before deploying.
