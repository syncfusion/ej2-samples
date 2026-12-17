# Internationalization and Formatting

## Overview

The sample browser loads locale and currency data, maps culture selections to currency defaults, and applies right-to-left behavior for supported cultures. Shared culture helpers load CLDR data and localization strings used by sample implementations.

This specification covers the repository's shared localization mechanism. It does not cover translation content maintained outside this repository.

## Goals

- Load CLDR and locale resources at browser startup.
- Apply culture and currency selections.
- Select a matching currency for a culture change.
- Enable RTL layout for Arabic and RTL-capable samples.
- Keep shared locale strings available to sample code.

## Input Sources

- CLDR files under `src/common/cldr-data/`.
- `src/common/locale-string.ts`.
- Culture and currency dropdown elements.
- Culture and currency values read from sample or shell state.
- Browser locale settings supplied by sample code or dropdown selection.

## Exclusions

- Translation accuracy maintained by external language services.
- Control package locale dictionaries not included in this repository.
- Server-side formatting.

## Components

- `src/common/culture-loader.ts`.
- Shared `index.ts` localization imports.
- CLDR supplemental and culture-specific JSON files.
- Syncfusion base locale APIs.
- RTL change handlers in the browser shell.

## Workflow

```text
Load CLDR resources
  --> Load repository locale strings
  --> Set initial culture and currency
  --> Observe culture changes
  --> Map culture to default currency
  --> Apply culture and currency to controls
  --> Apply RTL settings when required
```

## Processing Logic

- Numbering systems and currency data are registered through `loadCldr`.
- Repository locale data is loaded for Arabic, German, English, French Swiss, and Chinese resources.
- Shared locale strings are registered with `L10n`.
- English and USD are used as initial shell settings.
- Culture-to-currency mapping includes English to USD, German to EUR, Arabic to AED, Chinese to CNY, and French Swiss to CHF.
- Culture selection updates the culture and default currency.
- A direct currency selection updates currency independently.
- Arabic culture selection triggers RTL mode.

## Validation Rules

- Culture dropdown values must match a loaded culture key.
- Currency dropdown values must match a supported currency code.
- RTL must be enabled only for cultures explicitly configured to use it.
- CLDR JSON must be valid and loadable.
- Missing culture elements must not stop sample initialization.

## Output Structure

- Active Syncfusion culture.
- Active Syncfusion currency code.
- RTL or LTR shell behavior.
- Localized labels supplied through L10n.
- CLDR-based numbers, currencies, and calendars.

## Dependencies

- Syncfusion ej2-base locale APIs.
- CLDR JSON resources.
- Repository locale string module.
- Culture and currency dropdown markup.

## Error Handling

- Missing dropdown elements allow sample-specific culture loaders to return without applying selections.
- An unsupported culture is not mapped by the default culture helper.
- RTL handling falls back to LTR when the culture is not Arabic.
- Invalid CLDR imports fail during TypeScript or build processing.

## Success Criteria

- Supported cultures apply matching CLDR data.
- Culture changes update the default currency.
- Manual currency changes remain effective after culture selection.
- Arabic culture produces RTL layout.
- Locale resources remain usable across sample navigation.
