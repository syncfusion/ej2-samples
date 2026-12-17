# Sample Browser Navigation and Routing

## Overview

The sample browser uses URL hashes and the shared client runtime to navigate among sample pages, preserve theme selection, update the page chrome, and load the selected implementation. The behavior is implemented primarily in `src/common/index.ts`.

This specification covers repository-level routing and navigation behavior. It does not define Syncfusion control implementations.

## Goals

- Resolve a browser location to a theme, area, and sample.
- Render the corresponding HTML and JavaScript for the selected sample.
- Preserve navigation state during theme changes and SDK filtering.
- Provide desktop, tablet, and mobile navigation appropriate to the viewport.
- Recover from unknown or unsupported routes using safe defaults.
- Keep source, description, property, and action panels synchronized with the selected sample.

## Input Sources

- Hash strings in the browser address bar.
- Generated sample manifests from `src/**/sample.json`.
- The generated `src/common/sampleList.ts` inventory.
- Local storage for the previously selected theme.
- Browser and device capability queries.
- The active SDK sample-order filter.

## Exclusions

- Control-specific rendering behavior.
- The internal implementation of Syncfusion components.
- Server-side rendering.
- Deep-link persistence outside the browser hash and local storage.

## Components

- `src/common/index.ts`: shared browser shell and routing runtime.
- `src/common/propertypane.ts`: property and description panel rendering.
- `crossroads`: hash-route matching.
- `hasher`: hash change observation.
- `DataManager` and `Query`: sample inventory filtering and ordering.
- `Tab`, `TreeView`, `Sidebar`, `ListView`, and `Popup`: navigation and settings UI.

## Workflow

```text
Page load
  --> Read persisted theme
  --> Generate catalog and left-navigation models
  --> Register routes for all manifests
  --> Initialize hash handling
  --> Parse hash
  --> Load sample HTML and JavaScript
  --> Destroy or retain controls according to theme-switch rules
  --> Inject sample markup
  --> Invoke the sample entry function
  --> Update breadcrumb, source tabs, property pane, and descriptions
```

The browser initializes a default route when no route is present. The default path points to the Grid overview sample. This is observed in `routeDefault()` and is distinct from route behavior derived from sample manifests.

Each route represents a theme, control directory, and sample URL. An observed route shape is:

```text
#/<theme>/<area>/<sample>.html
```

The route loader obtains the TypeScript and HTML sources for display and loads the JavaScript implementation dynamically.

## Processing Logic

- The hash parser separates the theme, control, and sample segments.
- Theme changes update the persisted theme or reload when the theme family changes.
- Same-family dark and light transitions update the body class and may reroute without a full reload.
- Sample manifests can map a sample URL to a different source directory through `dir`.
- The manifest's `hideOnDevice` and runtime device checks remove unsupported samples on device modes.
- Prev/next navigation is derived from the active SDK-filtered sample order.
- Control and sample names are derived from manifest names and used for breadcrumbs and page titles.
- Dynamic source files declared by `sourceFiles` replace the normal TypeScript and HTML source pair.
- Unknown routes are redirected to a control's first sample or to the Grid overview fallback.

## Validation Rules

- A route must contain a theme, control directory, and sample name.
- The theme must belong to the supported theme collection for hash processing.
- The loaded sample must exist in the active sample inventory.
- Device-only samples must not appear in the mobile device sample list when filtered out by manifest state.
- HTML from sample files must pass content sanitization before injection.
- Inline scripts and inline event handlers must not be preserved in injected sample markup.
- Source links and new-window links must be built only from validated route components.

## Output Structure

The browser shell updates these outputs after navigation:

- Breadcrumb control name.
- Breadcrumb category and sample name.
- Document title.
- Main control content.
- Property pane.
- Action and explanatory descriptions.
- TypeScript and HTML source tabs.
- Previous and next navigation states.
- New-window sample URL.

## Dependencies

- Syncfusion navigation, popup, tab, list, sidebar, and base packages.
- Crossroads and Hasher packages.
- Browser local storage.
- Ajax source loading.
- Shared sample inventory and generated sample JavaScript.

## Error Handling

- Unsupported hash paths use a fallback sample route.
- Unsupported mobile routes show a toast indicating that the control is unavailable.
- Missing sample HTML or JavaScript is reported by the existing Promise and Ajax failure behavior.
- Missing source files do not prevent the route loader from continuing if no declared source override exists.
- Control cleanup occurs before a new sample is injected.
- Route text used in navigation attributes is escaped or converted to a safe fallback.

## Success Criteria

- Known routes load the matching sample and update navigation chrome.
- Default routes and fallback routes remain resolvable.
- Theme changes preserve the same sample when supported.
- Unsupported device routes are filtered or reported clearly.
- Dynamic scripts and HTML are loaded once and cleaned up appropriately.
- Previous and next controls reflect the active sample order.
