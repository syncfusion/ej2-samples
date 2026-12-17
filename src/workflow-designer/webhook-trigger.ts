import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowWebhookTriggerMessage } from '@syncfusion/ej2-workflow-designer';
import { TextBox } from '@syncfusion/ej2-inputs';
import { Button } from '@syncfusion/ej2-buttons';
import { webhookWorkflow } from './data-source';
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

const WEBHOOK_PAYLOAD: string = '{\n  "orderId": "ORD-1042",\n  "region": "EU",\n  "total": 129.5\n}';

/**
 * Webhook Trigger workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '640px',
        notificationRequested: simulatedNotify,
        created: (): void => {
            workflow.loadWorkflow(webhookWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    let payloadBox: TextBox = new TextBox({ multiline: true, value: WEBHOOK_PAYLOAD });
    payloadBox.appendTo('#wf-webhook-payload');

    new Button({ isPrimary: true }).appendTo('#wf-send-webhook');

    document.getElementById('wf-send-webhook').onclick = (): void => {
        let body: Object;
        const group: HTMLElement | null = payloadBox.element ? payloadBox.element.parentElement : null;
        try {
            body = JSON.parse(String(payloadBox.value || ''));
        } catch (error) {
            if (group) {
                group.classList.add('e-error');
            }
            return;
        }
        if (group) {
            group.classList.remove('e-error');
        }
        // The message stands in for what your backend forwards to the page.
        const message: WorkflowWebhookTriggerMessage = {
            workflowId: 'order-webhook', triggerId: 'OrderCreated', payload: body, authenticated: true
        };
        workflow.triggerWebhook(message).catch((): void => undefined);
    };
};
