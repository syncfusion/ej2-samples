import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { Shortcut, KEYBOARD_SHORTCUTS, accessibilityWorkflow } from './data-source';
import { injectSampleLayoutCss } from './workflow-sample-layout-css';

/** Notify steps: delivery is simulated. The step completes with what it would have sent. */
function simulatedNotify(args: WorkflowNotificationRequestedEventArgs): void {
    const notification: Partial<WorkflowNotification> = args.notification || {};
    args.complete({
        status: 'processed', simulated: true, channel: notification.channel || 'Email',
        recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
        message: notification.message || '', completedAtUtc: new Date().toISOString()
    });
}

/** Returns the id of the shortcut a key press triggers, or an empty string. */
function matchShortcut(event: KeyboardEvent): string {
    const ctrl: boolean = event.ctrlKey || event.metaKey;
    const key: string = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (ctrl && !event.altKey) {
        if (key === 'Enter') { return 'execute'; }
        if (key === 'z') { return event.shiftKey ? 'redo' : 'undo'; }
        if (key === 'y') { return 'redo'; }
        if (key === 'l') { return 'lock'; }
        if (key === 'Backspace' || key === 'Delete') { return 'clear'; }
        if (key === '+' || key === '=') { return 'zoomin'; }
        if (key === '-' || key === '_') { return 'zoomout'; }
        if (key === '0') { return 'reset'; }
        if (key === '1') { return 'fit'; }
        if (key === 's') { return 'export'; }
        if (key === 'o') { return 'import'; }
        return '';
    }
    if (event.altKey && !ctrl) {
        if (key === 'n') { return 'next'; }
        if (/^Arrow(Left|Right|Up|Down)$/.test(key)) { return 'move'; }
        return '';
    }
    if (event.shiftKey) {
        if (key === 's') { return 'note'; }
        if (key === 'a') { return 'arrange'; }
        return '';
    }
    switch (key) {
        case 'Delete': return 'delete';
        case 'Enter': return 'open';
        case 's': return 'select';
        case 'p': return 'pan';
        default: return '';
    }
}

/**
 * Keyboard Accessibility workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let timer: number = 0;
    const rows: { [shortcutId: string]: HTMLElement } = {};

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '620px',
        notificationRequested: simulatedNotify,
        created: (): void => {
            workflow.loadWorkflow(accessibilityWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    function textElement(tagName: string, className: string, text: string): HTMLElement {
        const element: HTMLElement = document.createElement(tagName);
        element.className = className;
        element.textContent = text;
        return element;
    }

    // Shortcut reference: one table per group.
    const panel: HTMLElement = document.getElementById('wf-shortcuts');
    ['Execution', 'Editing', 'Navigation', 'View', 'File'].forEach((group: string) => {
        const table: HTMLTableElement = document.createElement('table');
        table.className = 'kbd-table';
        table.appendChild(document.createElement('caption')).textContent = group;
        const body: HTMLElement = table.appendChild(document.createElement('tbody'));
        KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.group === group).forEach((item: Shortcut) => {
            const row: HTMLElement = body.appendChild(document.createElement('tr'));
            const keys: HTMLElement = row.appendChild(document.createElement('td'));
            item.keys.forEach((combo: string[], comboIndex: number) => {
                if (comboIndex > 0) {
                    keys.appendChild(textElement('span', 'kbd-plus', 'or'));
                }
                combo.forEach((key: string, index: number) => {
                    if (index > 0) {
                        keys.appendChild(textElement('span', 'kbd-plus', '+'));
                    }
                    keys.appendChild(textElement('kbd', 'kbd-key', key));
                });
            });
            row.appendChild(document.createElement('td')).textContent = item.action;
            rows[item.id] = row;
        });
        panel.appendChild(table);
    });

    function highlight(activeShortcutId: string): void {
        Object.keys(rows).forEach((key: string) => {
            rows[key].className = key === activeShortcutId ? 'is-active' : '';
        });
    }

    // Listen in the capture phase so the shortcut is seen before the designer handles the key.
    document.getElementById('wf-designer-host').addEventListener('keydown', (keyboardEvent: KeyboardEvent): void => {
        const target: HTMLElement = keyboardEvent.target as HTMLElement;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.closest('.e-dialog')) {
            return;
        }
        const shortcutId: string = matchShortcut(keyboardEvent);
        if (!shortcutId) {
            return;
        }
        const shortcut: Shortcut = KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.id === shortcutId)[0];
        highlight(shortcutId);
        document.getElementById('wf-shortcut-status').textContent = shortcut.keys[0].join(' + ') + ': ' + shortcut.action;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => highlight(''), 1500);
    }, true);
};
