import { loadCultureFiles } from '../common/culture-loader';
import { L10n } from '@syncfusion/ej2-base';
import { localizationData } from './localization-data';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { localizationWorkflow } from './data-source';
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

/**
 * Localization workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    L10n.load(localizationData);

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '620px',
        notificationRequested: simulatedNotify,
        locale: 'fr',
        created: (): void => {
            workflow.loadWorkflow(localizationWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
