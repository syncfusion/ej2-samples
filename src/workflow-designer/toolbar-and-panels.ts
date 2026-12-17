import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCanvasToolbarItem, WorkflowStep, WorkflowStickyNote, WorkflowToolbarItem } from '@syncfusion/ej2-workflow-designer';
import { Button, CheckBox, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { NOTE_COLORS, TOOLBAR_ITEMS, CANVAS_ITEMS, toolbarWorkflow } from './data-source';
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

/** Toolbar item names as readable labels, for example "ResetZoom" becomes "Reset Zoom". */
function itemLabel(item: string): string {
    return item.replace(/([a-z])([A-Z])/g, '$1 $2');
}

/** Returns `list` with `item` added (kept in the order of `all`) or removed. */
function toggleItem(selectedItems: string[], allItems: string[], item: string, checked: boolean): string[] {
    return checked ? allItems.filter((candidate: string) => selectedItems.indexOf(candidate) !== -1 || candidate === item) : selectedItems.filter((selectedItem: string) => selectedItem !== item);
}

/**
 * Toolbar and Panels workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let noteNumber: number = 0;
    let toolbarSelected: string[] = TOOLBAR_ITEMS.slice();
    let canvasSelected: string[] = CANVAS_ITEMS.slice();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '600px',
        notificationRequested: simulatedNotify,
        created: (): void => {
            workflow.loadWorkflow(toolbarWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    new CheckBox({
        label: 'Show Toolbar', checked: true,
        change: (changeArgs: ChangeEventArgs): void => {
            workflow.toolbarSettings.visible = changeArgs.checked;
            workflow.dataBind();
        }
    }).appendTo('#wf-show-toolbar');

    // One check box for each command, in the order the toolbar shows them.
    function addItemCheckBoxes(containerId: string, items: string[], onChange: (item: string, changeArgs: ChangeEventArgs) => void): void {
        const container: HTMLElement = document.getElementById(containerId);
        items.forEach((item: string) => {
            const input: HTMLInputElement = document.createElement('input');
            input.type = 'checkbox';
            container.appendChild(input);
            new CheckBox({
                label: itemLabel(item), checked: true,
                change: (changeArgs: ChangeEventArgs): void => onChange(item, changeArgs)
            }).appendTo(input);
        });
    }
    addItemCheckBoxes('wf-toolbar-items', TOOLBAR_ITEMS, (item: string, changeArgs: ChangeEventArgs): void => {
        toolbarSelected = toggleItem(toolbarSelected, TOOLBAR_ITEMS, item, changeArgs.checked);
        workflow.toolbarSettings.items = toolbarSelected as WorkflowToolbarItem[];
        workflow.dataBind();
    });
    addItemCheckBoxes('wf-canvas-items', CANVAS_ITEMS, (item: string, changeArgs: ChangeEventArgs): void => {
        canvasSelected = toggleItem(canvasSelected, CANVAS_ITEMS, item, changeArgs.checked);
        workflow.canvasToolbarSettings.items = canvasSelected as WorkflowCanvasToolbarItem[];
        workflow.dataBind();
    });

    new CheckBox({
        label: 'Show Step Collection', checked: true,
        change: (changeArgs: ChangeEventArgs): void => {
            workflow.stepPaletteSettings.visible = changeArgs.checked;
            workflow.dataBind();
        }
    }).appendTo('#wf-show-collection');

    ['wf-add-note', 'wf-remove-end'].forEach((id: string) => {
        new Button().appendTo('#' + id);
    });
    document.getElementById('wf-add-note').onclick = (): void => {
        const index: number = noteNumber++;
        const note: WorkflowStickyNote = {
            id: 'CodeNote' + index, content: '## Added from code\nCreated with `addWorkflowItem`.',
            position: { x: 140 + (index % 3) * 20, y: 140 + (index % 3) * 20 }, size: { width: 360, height: 160 },
            style: { fill: NOTE_COLORS.amber }
        };
        workflow.addWorkflowItem(note);
    };
    document.getElementById('wf-remove-end').onclick = (): void => {
        const end: WorkflowStep | undefined = workflow.getWorkflow().workflowSteps.find((step: WorkflowStep) => step.stepType === 'End');
        if (end && end.id) {
            workflow.removeWorkflowItem(end.id);
        }
    };
};
