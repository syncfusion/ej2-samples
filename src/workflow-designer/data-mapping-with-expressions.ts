import { loadCultureFiles } from '../common/culture-loader';
import { WorkflowDesigner } from '@syncfusion/ej2-workflow-designer';
import { dataMappingWorkflow } from './data-source';
import { injectSampleLayoutCss } from './workflow-sample-layout-css';

/**
 * Data Mapping with Expressions workflow designer sample
 */
// tslint:disable-next-line
(window as Window & { default?: () => void }).default = (): void => {
    loadCultureFiles();
    injectSampleLayoutCss();

    let workflow: WorkflowDesigner = new WorkflowDesigner({
        height: '700px',
        created: (): void => {
            workflow.loadWorkflow(dataMappingWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
