import { loadCultureFiles } from '../common/culture-loader';
import { FormRenderer } from '@syncfusion/ej2-form-renderer';
import { pagingSchema } from './datasource';

(window as any).default = (): void => {
    loadCultureFiles();

    const formRenderer: FormRenderer = new FormRenderer({
        schema: pagingSchema
    });
    formRenderer.appendTo('#form-renderer-control');
};
