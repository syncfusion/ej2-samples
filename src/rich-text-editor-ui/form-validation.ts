import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { FormValidator } from '@syncfusion/ej2-inputs';

(window as any).default = (): void => {
    loadCultureFiles();
    const editor: RichTextEditorUI = new RichTextEditorUI({
        placeholder: 'Describe your issue or feedback in detail...',
        extensions: [basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension],
        height: 200,
        valueFormat: 'html',
        enableFormSupport: true,
        counterSettings: {
            characters: {
                limit: 100
            },
            words: {
                limit: 50
            }
        },
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
            ]
        }
    });
    editor.appendTo('#editor');

    const formOptions: { [key: string]: Object } = {
        rules: {
            name: { required: [true, 'Please enter your name'] },
            email: {
                required: [true, 'Please enter your email'],
                email: [true, 'Please enter a valid email address']
            },
            subject: { required: [true, 'Please enter your subject'] },
            editor: {
                required: [true, 'Please enter a description'],
                minLength: [() => editor.ui.counter.getCharacterCount() >= 10, 'Description must be at least 10 characters'],
                maxLength: [() => editor.ui.counter.getCharacterCount() <= 100, 'Description cannot exceed 100 characters']
            }
        },
    };

    const formElement: HTMLFormElement = document.getElementById('feedbackForm') as HTMLFormElement;
    const formValidator: FormValidator = new FormValidator(formElement, formOptions as any);

    formElement.addEventListener('submit', (e: Event): void => {
        e.preventDefault();
        if (formValidator.validate()) {
            alert('Feedback submitted successfully!');
            formElement.submit();
        }
    });
};
