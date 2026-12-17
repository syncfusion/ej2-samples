import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCustomStepRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { CUSTOM_STEP_COLLECTION, hostEventWorkflow } from './data-source';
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

/** The input the onboarding Custom steps receive. */
interface OnboardingInput { company?: string; plan?: string; accountId?: string; }

let nextAccount: number = 5101;

/** A Custom step hands its work to the application, which completes or fails it. */
function onboardingActions(args: WorkflowCustomStepRequestedEventArgs): void {
    const props = args.step.props || {};
    const input: OnboardingInput = (props.input || {}) as OnboardingInput;
    const actionType: string = String(props.actionType || '');
    // A real application would call its own services here.
    window.setTimeout(() => {
        if (actionType === 'accounts.create') {
            args.complete({ accountId: 'ACC-' + (nextAccount++), company: input.company, plan: input.plan });
        } else if (actionType === 'workspaces.create') {
            args.complete({ url: 'https://app.contoso.example/w/' + String(input.accountId).toLowerCase() });
        } else {
            args.fail(new Error('No host action named "' + actionType + '".'));
        }
    }, 400);
}

/**
 * Custom Event Handling workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '560px',
        notificationRequested: simulatedNotify,
        customStepRequested: onboardingActions,
        stepPaletteSettings: CUSTOM_STEP_COLLECTION,
        created: (): void => {
            workflow.loadWorkflow(hostEventWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
