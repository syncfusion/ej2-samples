import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowDefinition, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowStep, WorkflowValidationMessage, WorkflowValidationResult } from '@syncfusion/ej2-workflow-designer';
import { Button } from '@syncfusion/ej2-buttons';
import { orderAlert, brokenOrderAlert } from './data-source';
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

interface ValidationView {
    summary: string;
    isValid: boolean;
    items: { type: string; step: string; message: string; code: string }[];
}

function validationView(designer: WorkflowDesigner): ValidationView {
    const result: WorkflowValidationResult = designer.validateWorkflow();
    const steps: WorkflowStep[] = designer.getWorkflow().workflowSteps;
    const stepNameOf = (stepId?: string): string => { const matchedStep: WorkflowStep | undefined = steps.filter((candidate: WorkflowStep) => candidate.id === stepId)[0]; return matchedStep ? (matchedStep.label || matchedStep.id || '') : ''; };
    const errors: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Error').length;
    const warnings: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Warning').length;
    const summary: string = result.isValid
        ? (warnings ? 'Ready to run, with ' + warnings + ' warning' + (warnings > 1 ? 's' : '') + '.' : 'No problems found. The workflow is ready to run.')
        : errors + ' error' + (errors > 1 ? 's' : '') + (warnings ? ' and ' + warnings + ' warning' + (warnings > 1 ? 's' : '') : '') + ' to fix before the workflow can run.';
    return {
        summary: summary,
        isValid: result.isValid,
        items: result.messages.map((validationMessage: WorkflowValidationMessage) => ({
            type: validationMessage.severity,
            step: validationMessage.stepId ? stepNameOf(validationMessage.stepId) : 'Workflow',
            message: validationMessage.message,
            code: validationMessage.code + (validationMessage.propertyPath ? ' · ' + validationMessage.propertyPath : '')
        }))
    };
}

/** Positions are authored in the JSON, so no layout helper is applied. */
function cloneWorkflow(definition: WorkflowDefinition): WorkflowDefinition {
    return JSON.parse(JSON.stringify(definition));
}

/**
 * Workflow Validation workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '600px',
        notificationRequested: simulatedNotify,
        workflowChanged: (): void => {
            show();
        },
        created: (): void => {
            workflow.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(show);
        }
    });
    workflow.appendTo('#workflow');

    new Button().appendTo('#wf-load-broken');
    new Button().appendTo('#wf-load-fixed');

    document.getElementById('wf-load-broken').onclick = (): void => {
        workflow.loadWorkflow(cloneWorkflow(brokenOrderAlert())).then(show);
    };
    document.getElementById('wf-load-fixed').onclick = (): void => {
        workflow.loadWorkflow(cloneWorkflow(orderAlert)).then(show);
    };

    function textElement(tagName: string, className: string, text: string): HTMLElement {
        const element: HTMLElement = document.createElement(tagName);
        if (className) {
            element.className = className;
        }
        element.textContent = text;
        return element;
    }

    function show(): void {
        const view: ValidationView = validationView(workflow);
        const status: HTMLElement = document.getElementById('wf-validation-status');
        status.className = 'wf-status ' + (view.isValid ? 'is-ok' : 'is-error');
        status.textContent = view.summary;
        const list: HTMLElement = document.getElementById('wf-validation-list');
        list.innerHTML = '';
        view.items.forEach((item: { type: string; step: string; message: string; code: string }) => {
            const row: HTMLElement = document.createElement('li');
            row.className = 'validation-item validation-' + item.type.toLowerCase();
            const head: HTMLElement = document.createElement('div');
            head.className = 'validation-head';
            head.appendChild(textElement('span', 'validation-type', item.type));
            head.appendChild(textElement('span', 'validation-step', item.step));
            row.appendChild(head);
            row.appendChild(textElement('div', '', item.message));
            row.appendChild(textElement('code', '', item.code));
            list.appendChild(row);
        });
    }
};
