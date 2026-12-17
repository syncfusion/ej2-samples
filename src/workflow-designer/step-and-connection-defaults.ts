import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowConnection, WorkflowConnectionType, WorkflowStep, WorkflowStepAppearance } from '@syncfusion/ej2-workflow-designer';
import { DropDownList, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBox, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { stepDefaultsWorkflow } from './data-source';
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

/** Step defaults: a vibrant palette with dark text on light fills. */
const DEFAULT_KINDS: { match: (t: string | undefined) => boolean; fill: string; stroke: string }[] = [
    { match: (t: string | undefined) => /Trigger$/.test(t || ''), fill: '#e8f0ff', stroke: '#3d5afe' },
    { match: (t: string | undefined) => t === 'ApiRequest', fill: '#e0f7fa', stroke: '#00acc1' },
    { match: (t: string | undefined) => t === 'Condition' || t === 'Switch', fill: '#fff3e0', stroke: '#fb8c00' },
    { match: (t: string | undefined) => t === 'Notify', fill: '#fce4f3', stroke: '#d81b9a' },
    { match: (t: string | undefined) => t === 'End', fill: '#ede7f6', stroke: '#5e35b1' }
];

const NEUTRAL_DEFAULT: WorkflowStepAppearance = { fill: '#f3e8ff', strokeColor: '#5e35b1', strokeWidth: 2, textColor: '#1f1147' };

const CONNECTOR_COLOR: string = '#7e57c2';

function stepDefaultsFor(colorByKind: boolean): (step: WorkflowStep) => WorkflowStep {
    return (step: WorkflowStep): WorkflowStep => {
        step.size = { width: 180, height: 76 };
        const kind = DEFAULT_KINDS.filter((defaultKind) => defaultKind.match(step.stepType))[0];
        step.appearance = colorByKind && kind ? { fill: kind.fill, strokeColor: kind.stroke, strokeWidth: 2, textColor: '#1f1147' } : NEUTRAL_DEFAULT;
        // Run states: running is magenta, completed is indigo, failed is amber.
        step.stateAppearance = {
            running: { fill: '#ffeffb', strokeColor: '#eb25d1', strokeWidth: 2, textColor: '#4a0b40' },
            completed: { fill: '#e8eaff', strokeColor: '#2a2fc7', strokeWidth: 2, textColor: '#10125c' },
            failed: { fill: '#fff1c2', strokeColor: '#b36b00', strokeWidth: 3, textColor: '#3d2400' }
        };
        return step;
    };
}

function connectionDefaultsFor(connectionType: WorkflowConnectionType): (connection: WorkflowConnection) => WorkflowConnection {
    return (connection: WorkflowConnection): WorkflowConnection => {
        const port: string = String(connection.sourcePort || '');
        connection.type = connectionType;
        connection.targetDecorator = 'Arrow';
        connection.style = port === 'false' ? { strokeColor: CONNECTOR_COLOR, strokeWidth: 2, strokeDashArray: '6 4' }
            : { strokeColor: CONNECTOR_COLOR, strokeWidth: 2 };
        // A completed connection turns indigo and thicker while the run moves through it.
        connection.successStyle = { strokeColor: '#2a2fc7', strokeWidth: 4 };
        return connection;
    };
}

/**
 * Step and Connection Defaults workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let connectionType: WorkflowConnectionType = 'Orthogonal';
    let colorByKind: boolean = true;

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '620px',
        getStepDefaults: stepDefaultsFor(true),
        getConnectionDefaults: connectionDefaultsFor('Orthogonal'),
        notificationRequested: simulatedNotify,
        created: (): void => {
            workflow.loadWorkflow(stepDefaultsWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    function reapply(): void {
        // Changing a callback re-applies it: values from the previous callback are replaced, values set on items are kept.
        workflow.getStepDefaults = stepDefaultsFor(colorByKind);
        workflow.getConnectionDefaults = connectionDefaultsFor(connectionType);
        workflow.dataBind();
    }

    new DropDownList({
        dataSource: ['Orthogonal', 'Straight', 'Bezier'], value: 'Orthogonal', width: '180px',
        change: (changeArgs: DropDownChangeEventArgs): void => {
            connectionType = changeArgs.value as WorkflowConnectionType;
            reapply();
        }
    }).appendTo('#wf-connection-type');

    new CheckBox({
        label: 'Color Steps by Kind', checked: true,
        change: (changeArgs: ChangeEventArgs): void => {
            colorByKind = changeArgs.checked;
            reapply();
        }
    }).appendTo('#wf-color-by-kind');
};
