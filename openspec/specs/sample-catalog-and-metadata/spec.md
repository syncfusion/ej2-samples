# Sample Catalog and Metadata

## Overview

The repository organizes executable samples through `sample.json` files. Each manifest defines a sample area's display name, directory, category, and sample entries. Build scripts aggregate these manifests into a shared catalog consumed by the browser shell and bundler.

This specification covers catalog discovery, metadata shape, ordering, and generated inventories. It does not define the behavior of individual sample implementations.

## Goals

- Define a discoverable convention for adding a sample area.
- Generate a browser catalog from source manifests.
- Carry display, category, API, description, status, and source metadata to the browser.
- Support device filtering and alternate source directories.
- Preserve shared category order across the navigation shell.

## Input Sources

- `src/<area>/sample.json`.
- `src/common/sampleOrder.json`.
- `build-config.json` for split-build component and sample selection.
- Source directories containing paired `.ts` and `.html` files.
- Optional sample status fields and accessibility configuration.

## Exclusions

- Control API behavior.
- The generated HTML or JavaScript implementation.
- External documentation not stored in repository files.

## Components

- Per-area `sample.json` manifests.
- Gulp `create-sampleList` task.
- Webpack sample entry discovery.
- `src/common/sampleOrder.json`.
- `src/common/sampleList.ts`.
- `build-config.json`.
- Sample browser tree and list renderers.

## Workflow

```text
Discover sample.json
  --> Parse directory and sample metadata
  --> Register catalog entries
  --> Add entries to sample order
  --> Generate source-list artifacts
  --> Build Webpack entries
  --> Render navigation trees
  --> Resolve browser routes
```

The repository convention requires source files for a sample to use the same base name as the URL and to coexist with their manifest. Folder names and file names avoid whitespace.

## Processing Logic

- A manifest contains `name`, `directory`, `category`, and `samples`.
- Each sample entry uses `url` as a file and route identifier.
- `name` supplies display text.
- `category` supplies grouping text.
- `dir` optionally identifies a source directory different from the manifest directory.
- `hideOnDevice` removes a sample from device-oriented catalog filtering.
- `ftName` may provide a documentation or feature-name identifier.
- `api` metadata provides API properties used by source documentation surfaces.
- `description` supplies sample documentation text.
- `sourceFiles` can replace default TypeScript and HTML source displays.
- Status fields are converted into update, new, preview, or other badge labels.

The Gulp manifest task reads every `src/**/sample.json`, creates temporary fragments, and writes a combined sample order. Webpack also reads sample manifests directly and creates an entry for each sample URL.

## Validation Rules

- Area folder names must not contain whitespace.
- Source file names must not contain whitespace.
- A `.ts` and `.html` file should use the manifest sample URL base name.
- A manifest directory should correspond to the source folder unless `dir` is explicitly supplied.
- Sample URLs must be unique within the manifest.
- Hide-on-device entries must be filtered consistently in the browser.
- Manifest JSON must be valid.
- Repository lint configuration includes manifest JSON and file-name checks.

## Output Structure

The catalog produces:

- Browser control groups.
- Sample lists per area.
- Route entries.
- Generated Webpack entries.
- Source sample-order fragments.
- Breadcrumb and page title names.
- API documentation data.
- Sample status badges.

## Dependencies

- Node.js filesystem and Glob APIs.
- Gulp.
- Webpack.
- Syncfusion DataManager and Query runtime.
- Shared CLDR and localization data.

## Error Handling

- Missing manifests mean the area is not discoverable through the generated catalog.
- Missing source files cause Ajax failures in route loading.
- Invalid manifest JSON stops build aggregation when parsing is reached.
- Duplicate or mismatched URLs can produce route or entry collisions.
- Unknown alternate directories are resolved only when `dir` names an existing source folder.
- Invalid navigation labels are escaped by the browser shell.

## Success Criteria

- Each catalog entry maps to a valid source route.
- `sample.json` metadata appears consistently in navigation and source panels.
- Generated inventories cover the repository's manifest set.
- Device filtering removes entries marked as hidden.
- Adding a manifest and matching source files is sufficient to register a sample.
