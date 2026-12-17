# Accessibility Validation

## Overview

The repository includes an accessibility reporting workflow based on axe-core. The browser shell can launch a report that scans the active sample's demo section, applies sample-specific exclusions or ignored failures, and opens an external report page with scan results.

This specification covers repository-provided accessibility tooling. It does not claim that every sample passes every accessibility rule.

## Goals

- Run WCAG-oriented accessibility checks for a selected sample.
- Support sample-specific rule overrides.
- Ignore known failures only through explicit manifest configuration.
- Present targets, rule tags, and failure counts in a report.
- Prevent hidden demo panels from escaping a scan.

## Input Sources

- Active browser hash.
- `src/<area>/sample.json` accessibility metadata.
- axe-core bundled at `src/common/accessibility/axe.min.js`.
- Active demo or document DOM.
- Theme names for theme-specific ignore rules.

## Exclusions

- A repository-wide manual accessibility audit.
- Certification or legal conformance approval.
- Control package internal accessibility behavior beyond axe findings.
- Remediation performed outside the report workflow.

## Components

- `src/common/accessibility/axe-integration.ts`.
- Bundled axe-core script.
- `src/common/accessibility/report.html`.
- `src/common/accessibility/report.mjs`.
- `src/common/accessibility/report.css`.
- Toolbar integration in `src/common/index.ts`.

## Workflow

```text
User starts accessibility report
  --> Load axe-core
  --> Identify active control and sample
  --> Load sample accessibility metadata
  --> Temporarily reveal a hidden demo panel
  --> Run axe against the demo section
  --> Filter explicit exclusions and ignored failures
  --> Restore hidden panel state
  --> Open report page
  --> Render formatted results
```

## Processing Logic

- The demo section is preferred as the scan target.
- Hidden demo panels are temporarily shown with inline style and aria changes.
- Original panel state is restored after scan execution.
- Accessibility metadata is read from the active sample entry.
- Theme overrides choose values for the exact theme or theme family.
- Scan rules run the WCAG 2A, 2AA, 2AAA, and Section 508 tag set.
- Ignored failures match rule IDs and DOM selectors.
- Rule tags are formatted into human-readable WCAG levels.
- Violation node targets are formatted for display.

## Validation Rules

- Control and sample segments must exist in the hash before metadata is requested.
- axe-core must be available before report execution.
- Exclude rules and explicit ignores must come from sample metadata.
- The report page must receive scan results in a same-window-compatible state.
- Popup-blocked report windows must produce a visible alert.
- Theme-specific ignores must match the active theme or base theme.

## Output Structure

The report result retains:

- Violations.
- Affected node targets.
- Rule IDs.
- WCAG tags.
- Sample-specific exclusions.
- Theme-specific ignored failures.
- Summary counts.

## Dependencies

- Bundled axe-core.
- Browser DOM APIs.
- Popup window support.
- Sample manifest JSON.
- Report page scripts and styles.

## Error Handling

- Missing or malformed sample metadata returns an empty configuration.
- Fetch failures disable sample-specific overrides and warn in the console.
- If axe-core fails to load, the scan throws and the user receives an alert.
- Popup blocking stops report opening and displays an alert.
- Rule filtering tolerates missing violations or missing node lists.
- Restoring hidden panel state occurs after successful scan setup.

## Success Criteria

- A report opens for a successfully loaded axe-core scan.
- Hidden demo panels are included without permanent DOM changes.
- Explicit sample exceptions are reflected in reported violations.
- WCAG tags are displayed in a readable form.
- Scan failures are explicit and do not create a misleading success report.
