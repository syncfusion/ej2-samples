import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner } from '@syncfusion/ej2-workflow-designer';
import { manualWorkflow } from './data-source';
import { injectSampleLayoutCss } from './workflow-sample-layout-css';

/**
 * Manual Trigger workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '560px',
        created: (): void => {
            workflow.loadWorkflow(manualWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
