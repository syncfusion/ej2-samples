# Theme and Preference Management

## Overview

The sample browser provides theme switching, mouse-or-touch interaction preference, local sample settings, and device-responsive pane behavior. Preferences are applied at browser startup and may persist across navigation and reloads.

This specification describes shared browser preferences. Component-specific theme support remains delegated to the Syncfusion packages and sample implementations.

## Goals

- Persist the selected theme.
- Support light, dark, high-contrast, and legacy theme families.
- Apply themes consistently to the shell and loaded samples.
- Preserve mouse or touch mode.
- Maintain responsive sidebar and property-pane behavior.
- Avoid unnecessary reloads for same-family theme transitions.

## Input Sources

- Local storage keys such as `previousTheme` and `ej2-switch`.
- Hash theme segments.
- Browser media-query results.
- Device capability detection.
- Theme dropdown selections.
- Mouse or touch controls.

## Exclusions

- Control package-specific theme internals.
- Theme asset generation.
- User settings persisted outside browser storage.
- Server-side theme configuration.

## Components

- Theme constants and dropdowns in `src/common/index.ts`.
- `styles/` theme assets.
- Shared Syncfusion sidebar and popup components.
- Local storage.
- Gulp theme and styles tasks.

## Workflow

```text
Read local preferences
  --> Determine viewport mode
  --> Apply theme and ripple settings
  --> Configure sidebar and settings panels
  --> Observe hash or dropdown theme changes
  --> Persist or reload as required
  --> Reapply browser class and route state
```

On startup, the browser defaults to `tailwind3` when no previous theme is stored. A stored switch mode defaults to `mouse` unless device or viewport detection selects touch.

## Processing Logic

- Supported theme collection values include material, Bootstrap, Fluent, Tailwind, and high-contrast variants.
- Legacy theme names are redirected to current equivalents when appropriate.
- Dark variants are distinguished by family and suffix.
- Theme-family changes can reload the page.
- Same-family dark or light transitions update the body class directly.
- Ripple is enabled for Material themes or missing theme state.
- Device and viewport widths determine mobile, tablet, and desktop behavior.
- Mobile mode hides desktop settings and moves property content into a mobile property pane.
- Tablet mode can hide one content tab and adjust the left pane.

## Validation Rules

- Only themes in the theme collection trigger normal hash theme updates.
- Theme family comparisons use the theme name with a dark suffix removed.
- Theme overrides must retain a valid CSS or theme link state.
- Touch mode must be selected for small viewports or device modes.
- Sidebar operations must not leave the mobile overlay active.

## Output Structure

- Browser body theme class.
- Active theme dropdown state.
- Loaded theme stylesheet.
- Persisted previous theme.
- Mouse or touch interaction mode.
- Responsive sidebar state.
- Mobile or desktop settings controls.

## Dependencies

- Browser local storage.
- Media queries and Syncfusion Browser detection.
- Theme CSS assets.
- Syncfusion sidebar, dropdown, popup, and animation packages.

## Error Handling

- Missing theme preference falls back to `tailwind3`.
- Missing switch preference falls back to `mouse`.
- Unsupported theme hash values do not replace the selected theme.
- Theme switching records the active theme only after a valid transition.
- Sidebar cleanup remains bounded to the browser viewport type.

## Success Criteria

- A reload restores the last valid selected theme.
- Theme changes apply without stale shell state.
- Touch devices receive the touch interaction mode.
- Responsive panes open and close consistently.
- Legacy theme names are handled without route corruption.
