import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowDefinition, WorkflowError, WorkflowToolbarItem } from '@syncfusion/ej2-workflow-designer';
import { Button } from '@syncfusion/ej2-buttons';
import { TextBox } from '@syncfusion/ej2-inputs';
import { saveLoadWorkflow } from './data-source';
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

function downloadWorkflow(json: string): void {
    const link: HTMLAnchorElement = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    link.download = 'newsletter-signup.json';
    link.click();
    URL.revokeObjectURL(link.href);
}

/**
 * Save and Load workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();
    let saved: string = '';
    let loading: boolean = false;

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '600px',
        toolbarSettings: { items: ['Undo', 'Redo', 'Layout', 'Run', 'ReadOnly'] as WorkflowToolbarItem[] },
        notificationRequested: simulatedNotify,
        workflowChanged: (): void => {
            if (!loading) {
                setStatus('Unsaved changes.', 'dirty');
            }
        },
        created: (): void => {
            workflow.loadWorkflow(saveLoadWorkflow()).then(() => {
                saved = workflow.saveWorkflow();
                setJson(saved);
                setStatus('All changes are saved.', 'ok');
            });
        }
    });
    workflow.appendTo('#workflow');

    let workflowText: TextBox = new TextBox({ multiline: true });
    workflowText.appendTo('#wf-workflow-json');

    new Button({ isPrimary: true }).appendTo('#wf-save');
    ['wf-revert', 'wf-download', 'wf-open-file', 'wf-apply-json'].forEach((id: string) => {
        new Button().appendTo('#' + id);
    });

    function setStatus(text: string, kind: string): void {
        const status: HTMLElement = document.getElementById('wf-save-status');
        status.className = 'wf-status is-' + kind;
        status.textContent = text;
    }

    function setJson(json: string): void {
        workflowText.value = json;
        workflowText.dataBind();
    }

    function load(source: File | string | WorkflowDefinition, label: string): void {
        loading = true;
        workflow.loadWorkflow(source).then(() => {
            setJson(workflow.saveWorkflow());
            setStatus(label + ' All changes are saved.', 'ok');
        }).catch((error: WorkflowError) => {
            setStatus('The workflow could not be loaded (' + error.code + '): ' + error.message, 'error');
        }).then(() => {
            loading = false;
        });
    }

    document.getElementById('wf-save').onclick = (): void => {
        saved = workflow.saveWorkflow();
        setJson(saved);
        setStatus('Saved at ' + new Date().toLocaleTimeString() + '.', 'ok');
    };
    document.getElementById('wf-revert').onclick = (): void => {
        load(saved, 'Reverted to the last saved version.');
    };
    document.getElementById('wf-apply-json').onclick = (): void => {
        load(String(workflowText.value || ''), 'Workflow loaded from JSON.');
    };
    document.getElementById('wf-download').onclick = (): void => {
        downloadWorkflow(workflow.saveWorkflow());
    };
    const fileInput: HTMLInputElement = document.getElementById('wf-file-input') as HTMLInputElement;
    document.getElementById('wf-open-file').onclick = (): void => {
        fileInput.click();
    };
    fileInput.onchange = (): void => {
        if (fileInput.files && fileInput.files[0]) {
            load(fileInput.files[0], 'Opened ' + fileInput.files[0].name + '.');
            fileInput.value = '';
        }
    };
};
