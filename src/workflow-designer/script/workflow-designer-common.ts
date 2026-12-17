/**
 * Shared helpers for the Workflow Designer TypeScript samples.
 *
 * The functions in this module are loaded by every Workflow Designer
 * sample via `loadCultureFiles()` and provide the cross-cutting plumbing
 * (culture data, theme detection, common DOM wiring, etc.) that individual
 * samples should not have to repeat.
 */

let isMobile: boolean;

/**
 * Hooks up sample-wide event handlers such as responsive layout
 * adjustments triggered by the browser matchMedia API.
 */
export function addEvents(): void {
    isMobile = window.matchMedia('(max-width:550px)').matches;
    if (isMobile) {
        // Sample layouts collapse the side panels on narrow viewports.
    }
}

/**
 * Returns true when the current viewport is below the mobile breakpoint
 * used by the Workflow Designer samples.
 */
export function isMobileView(): boolean {
    return isMobile || window.matchMedia('(max-width:550px)').matches;
}