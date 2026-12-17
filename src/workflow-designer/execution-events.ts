import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCustomStepRequestedEventArgs, WorkflowApiRequest, WorkflowBeforeItemRemoveEventArgs, WorkflowBeforeRequestSendEventArgs, WorkflowBeforeStepExecuteEventArgs, WorkflowChangedEventArgs, WorkflowExecutionCompletedEventArgs, WorkflowExecutionError, WorkflowExecutionResult, WorkflowExecutionStepCompletedEventArgs, WorkflowExecutionStepFailedEventArgs, WorkflowExecutionStepStartedEventArgs, WorkflowSelectionChangedEventArgs, WorkflowStep } from '@syncfusion/ej2-workflow-designer';
import { Button } from '@syncfusion/ej2-buttons';
import { CUSTOM_STEP_COLLECTION, EVENT_REFERENCE, eventsWorkflow } from './data-source';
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

/** The input the purchasing and inventory Custom steps receive. */
interface ProductLine { title: string; price: number; stock: number; }
interface PurchasingInput { sku?: string; quantity?: number; budget?: number; products?: ProductLine[]; }

let purchaseOrder: number = 40210;

/** The application's own work behind the samples' Custom steps. */
function sampleCustomActions(args: WorkflowCustomStepRequestedEventArgs): void {
    const props = args.step.props || {};
    const input: PurchasingInput = (props.input || {}) as PurchasingInput;
    const actionType: string = String(props.actionType || '');
    const round = (value: number): number => Math.round(value * 100) / 100;
    switch (actionType) {
    case 'purchasing.createOrder':
        args.complete({ poNumber: 'PO-' + (purchaseOrder++), sku: input.sku, quantity: Number(input.quantity), total: round(Number(input.budget)) });
        return;
    case 'inventory.stockValue': {
        const products: ProductLine[] = Array.isArray(input.products) ? input.products : [];
        const lines = products.map((product) => ({ title: product.title, units: product.stock, value: round(product.price * product.stock) }));
        args.complete({ total: round(lines.reduce((sum: number, line: { value: number }) => sum + line.value, 0)), lines: lines });
        return;
    }
    default:
        args.fail(new Error('This sample has no host action named "' + actionType + '".'));
    }
}

interface EventEntry { id: number; name: string; detail: string; groupKey: string; groupTitle: string; run: boolean; }

let entryNumber: number = 0;

function truncateText(value: object | string | undefined, limit: number = 90): string {
    let text: string;
    try { text = typeof value === 'string' ? value : JSON.stringify(value); } catch (serializationError) { text = String(value); }
    text = text === undefined ? '' : text;
    return text.length > limit ? text.slice(0, limit) + '…' : text;
}

/** The arguments worth showing for each event (the built-in log already has the full step output). */
function describeEvent(name: string, args: object): string {
    switch (name) {
    case 'executionStarted': return 'run started';
    case 'beforeStepExecute': return 'cancel: ' + !!(args as WorkflowBeforeStepExecuteEventArgs).cancel;
    case 'executionStepStarted': return 'stepType: ' + (args as WorkflowExecutionStepStartedEventArgs).step.stepType;
    case 'executionStepCompleted': return 'result: ' + truncateText((args as WorkflowExecutionStepCompletedEventArgs).response);
    case 'executionStepFailed': {
        const error: WorkflowExecutionError = (args as WorkflowExecutionStepFailedEventArgs).error;
        return (error.code ? error.code + ': ' : '') + error.message;
    }
    case 'beforeRequestSend': {
        const a = args as WorkflowBeforeRequestSendEventArgs;
        const request = a.request as WorkflowApiRequest;
        return a.requestType + ' ' + String(request.method || '') + ' ' + String(request.url || '');
    }
    case 'customStepRequested': {
        const a = args as WorkflowCustomStepRequestedEventArgs;
        const props = a.step.props || {};
        return 'actionType: ' + String(props.actionType || '') + ', input: ' + truncateText(props.input as object | string | undefined, 60);
    }
    case 'notificationRequested': {
        const notification: Partial<WorkflowNotification> = (args as WorkflowNotificationRequestedEventArgs).notification || {};
        return (notification.channel || 'Email') + ' to ' + (notification.to || '') + ': ' + (notification.subject || '');
    }
    case 'executionCompleted': {
        const result: WorkflowExecutionResult = (args as WorkflowExecutionCompletedEventArgs).result;
        return 'status: ' + result.status + (result.error ? ' (' + result.error.code + ')' : '');
    }
    case 'workflowChanged': return 'changeType: ' + ((args as WorkflowChangedEventArgs).changeType || 'edit');
    case 'selectionChanged': return 'selected: ' + (((args as WorkflowSelectionChangedEventArgs).selectedItem || {}).id || 'nothing');
    case 'beforeItemRemove': return 'item: ' + ((args as WorkflowBeforeItemRemoveEventArgs).item.id || '');
    default: return '';
    }
}

/** Turns a raised event into a log entry grouped by step. */
function toEventEntry(name: string, args: object): EventEntry {
    const step: WorkflowStep | undefined = (args as { step?: WorkflowStep }).step;
    const key: string = step ? 'step-' + step.id : (/^execution/.test(name) ? 'run' : 'design');
    const title: string = step ? (step.label || step.id) + ' · ' + step.stepType : (key === 'run' ? 'Workflow run' : 'Design time');
    return { id: entryNumber++, name: name, detail: describeEvent(name, args), groupKey: key, groupTitle: title, run: key !== 'design' };
}

/** Groups logged events by the step (or run) that raised them. */
function groupEntries(entries: EventEntry[]): { key: string; title: string; rows: EventEntry[] }[] {
    const groups: { key: string; title: string; rows: EventEntry[] }[] = [];
    entries.forEach((entry: EventEntry) => {
        let group = groups.filter((existingGroup) => existingGroup.key === entry.groupKey)[0];
        if (!group) { group = { key: entry.groupKey, title: entry.groupTitle, rows: [] }; groups.push(group); }
        group.rows.push(entry);
    });
    return groups;
}

/**
 * Execution Events workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let entries: EventEntry[] = [];

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '640px',
        stepPaletteSettings: CUSTOM_STEP_COLLECTION,
        notificationRequested: simulatedNotify,
        customStepRequested: sampleCustomActions,
        created: (): void => {
            EVENT_REFERENCE.forEach((eventReference: { name: string; when: string }) => {
                workflow.addEventListener(eventReference.name, (args: object) => record(eventReference.name, args));
            });
            workflow.loadWorkflow(eventsWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    new Button().appendTo('#wf-clear-events');
    document.getElementById('wf-clear-events').onclick = (): void => {
        entries = [];
        render();
    };

    function record(name: string, args: object): void {
        const entry: EventEntry = toEventEntry(name, args);
        // A new run replaces the entries of the previous run; design-time entries are kept.
        entries = (name === 'executionStarted' ? entries.filter((entry: EventEntry) => !entry.run) : entries).concat(entry);
        render();
    }

    function render(): void {
        const last: EventEntry | null = entries.length ? entries[entries.length - 1] : null;
        const host: HTMLElement = document.getElementById('wf-event-groups');
        host.innerHTML = '';
        groupEntries(entries).forEach((group: { key: string; title: string; rows: EventEntry[] }) => {
            const section: HTMLElement = document.createElement('section');
            section.className = 'event-group' + (last && group.key === last.groupKey ? ' is-active' : '');
            const heading: HTMLElement = document.createElement('h4');
            heading.textContent = group.title;
            section.appendChild(heading);
            group.rows.forEach((row: EventEntry) => {
                const line: HTMLElement = document.createElement('div');
                line.className = 'event-row' + (last && row.id === last.id ? ' is-current' : '');
                const name: HTMLElement = document.createElement('code');
                name.textContent = row.name;
                const detail: HTMLElement = document.createElement('span');
                detail.textContent = row.detail;
                line.appendChild(name);
                line.appendChild(detail);
                section.appendChild(line);
            });
            host.appendChild(section);
        });
    }
};
