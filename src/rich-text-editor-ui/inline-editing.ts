import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, commentsExtension, subscriptExtension, superscriptExtension, 
        fontColorExtension, backgroundColorExtension, alignmentExtension,
        imageExtension, tableExtension, fontFamilyExtension, findReplaceExtension, fontSizeExtension, 
        clearFormatExtension,
        formatPainterExtension} from '@syncfusion/ej2-richtexteditor-ui';
import { INLINE_EDITING_CONTENT } from './inline-editing-content';

(window as any).default = (): void => {
    loadCultureFiles();
    const editor: RichTextEditorUI = new RichTextEditorUI({
        placeholder: 'Type something ...',
        value: INLINE_EDITING_CONTENT,
        toolbarSettings: {
            enable: false
        },
        quickToolbarSettings: {
            text: [
                'Undo', 'Redo', '|',
                'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                'FontColor', 'BackgroundColor', '|',
                'Formats', 'Alignment', '|',
                'Table', 'Image', 'Link', '|',
                'FontName', 'FontSize', '|',
                'AddComment', '|', 'FindReplace', '|',
                'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                'Subscript', 'Superscript', '|', 'FormatPainter', 'ClearFormat'
            ]
        },
        commentSettings: {
            user: {
                id: 'alex-morgan',
                name: 'Alex Morgan',
                color: '#6750A4'
            },
            documentId: 'comments-review'
        },
        extensions: [basicExtension, commentsExtension, subscriptExtension, superscriptExtension, 
        fontColorExtension, backgroundColorExtension, alignmentExtension,
        imageExtension, tableExtension, fontFamilyExtension, findReplaceExtension, fontSizeExtension, clearFormatExtension, formatPainterExtension]
    });
    editor.appendTo('#editor');
};
