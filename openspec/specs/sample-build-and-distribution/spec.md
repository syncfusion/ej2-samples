# Sample Build and Distribution

## Overview

The repository builds a browser-based catalog of Essential JS 2 samples, generates standalone published pages, applies SEO metadata, ships theme assets, and creates deployment splits. Gulp is the primary build orchestrator and Webpack creates JavaScript entries.

This specification covers repository build and distribution behavior. External Jenkins and deployment infrastructure are described only where observable.

## Goals

- Aggregate sample manifests and source entries.
- Compile TypeScript and package sample assets.
- Generate standalone sample pages and bundles.
- Ship styles and sitemap output.
- Produce component-oriented build distributions.
- Apply SEO and canonical metadata to published HTML.
- Execute browser test navigation coverage.

## Input Sources

- `package.json` dependencies and scripts.
- `gulpfile.js`.
- `webpack.config.js`.
- `build-config.json`.
- `config.json`.
- `src/**/sample.json`.
- `canonical-urls.json`.
- `sampleOrder.json`.
- Jenkins pipeline configuration.

## Exclusions

- External Jenkins shared-library implementation.
- Third-party package internals.
- Remote publishing credentials and storage.
- Individual sample build behavior.

## Components

- Gulp build tasks.
- Webpack entry generation.
- TypeScript compiler configuration.
- Karma and Jasmine test configuration.
- Standalone generated `samples/<area>/<sample>/` output.
- Component split directories.
- Jenkins pipeline.

## Workflow

```text
Install dependencies
  --> Generate catalog entries
  --> Generate Webpack entries
  --> Compile scripts and styles
  --> Generate standalone sample assets
  --> Apply SEO and canonical metadata
  --> Ship themes
  --> Generate sitemap
  --> Run browser navigation tests
  --> Publish or split build outputs
```

The package scripts expose `sb-build`, `ui-build`, `test`, and `ci-publish`. The UI build sequence includes SEO changes, build, style shipping, and sitemap generation. The split build process creates component-specific distributions from the shared repository.

## Processing Logic

- Webpack reads each `sample.json` and creates entries at `src/<directory>/<url>`.
- Alternate manifest directories are used for entry resolution when a sample defines `dir`.
- Gulp `create-sampleList` aggregates control metadata.
- Build configuration identifies groups such as Grid, File Manager, Gantt, Diagram, rich-text, Scheduler, smart controls, Charts, and general UI.
- UI split tasks copy the repository, remove components outside the requested split, and rewrite sample order and default routing.
- SEO task processing finds standalone `samples/**/index.html` pages.
- SEO updates title, description, heading text, CSS, and canonical URL.
- Default or overview pages use canonical URLs from `canonical-urls.json` when configured.
- Other pages use a generated demos URL.
- File and publish tasks are delegated to external helper packages or Jenkins shared scripts.

## Validation Rules

- A manifest must yield a valid Webpack entry.
- Source and manifest directory names must follow repository file conventions.
- Component split lists must match the build configuration.
- Published standalone pages must retain a canonical link.
- SEO titles and descriptions must correspond to control and sample metadata.
- TypeScript, HTML, JSON, and style lint checks are configured through repository tooling.
- Browser tests navigate every catalog sample except explicitly excluded categories or names.

## Output Structure

Primary outputs include:

- Shared JavaScript bundles.
- Standalone sample `index.html` pages.
- Compiled sample scripts.
- Theme and component CSS.
- Sitemap XML.
- Component split directories.
- SEO-modified HTML.
- Test reports.

## Dependencies

- Gulp and Gulp plugins.
- Webpack.
- TypeScript.
- Syncfusion packages.
- Shell and filesystem utilities.
- Karma, Jasmine, and RequireJS.
- External `ej2-sample-helper-test`.
- Jenkins shared pipeline scripts.

## Error Handling

- Missing standalone pages or metadata logs or stops the associated task according to Gulp behavior.
- Invalid component keys stop UI splitting before directory creation.
- Missing split source folders produce warnings without inferred behavior.
- Publish failures are represented by Jenkins failure status and notification scripts.
- Invalid route or build metadata can produce missing entries or fallbacks.
- External publishing behavior is not reimplemented or verified in this repository.

## Success Criteria

- All manifest samples can produce source and published entries.
- Component splits contain only configured components and assets.
- SEO pages contain titles, descriptions, and canonical URLs.
- Themes and styles are present in build outputs.
- Browser navigation tests complete without uncaught sample errors.
- CI build and publishing stages report an accurate status.
