import { loadCultureFiles } from '../common/culture-loader';
import { FormBuilder, InlineEditing } from '@syncfusion/ej2-form-builder';

FormBuilder.Inject(InlineEditing);

(window as any).default = (): void => {
    loadCultureFiles();

    const formBuilder: FormBuilder = new FormBuilder({
        mode: 'Developer',
        enableInlineEditing: true,
        schema: {
            "properties": {
            },
            "layout": [
            ],
            "settings": {
                "name": "Untitled Form",
                "width": "100%"
            }
        }
    });
    formBuilder.appendTo('#form-builder-control');
};
