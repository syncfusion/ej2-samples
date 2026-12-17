import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCustomStepRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, stepTypesWorkflow } from './data-source';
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

/**
 * Step Types workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '760px',
        notificationRequested: simulatedNotify,
        customStepRequested: sampleCustomActions,
        stepPaletteSettings: CUSTOM_STEP_COLLECTION,
        created: (): void => {
            workflow.loadWorkflow(stepTypesWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
