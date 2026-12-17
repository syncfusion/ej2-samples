import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, standardExtension, trackChangesExtension, versionHistoryExtension, commentsExtension, IndexedDbVersionHistoryStorage } from '@syncfusion/ej2-richtexteditor-ui';
import { FULL_FEATURED_CONTENT } from './full-featured-content';

const hostUrl: string = 'https://services.syncfusion.com/js/production/';

/** A user that can be mentioned in the editor. */
interface MentionUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    avatarUrl: string;
}

const mentionUsers: MentionUser[] = [
    { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
    { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'src/rich-text-editor-ui/images/2.png' },
    { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
    { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'src/rich-text-editor-ui/images/4.png' },
    { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'src/rich-text-editor-ui/images/5.png' },
    { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'src/rich-text-editor-ui/images/6.png' }
];

/** Suggestion template: the avatar followed by the name of the user. */
const userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:24px;height:24px;min-width:24px;border-radius:50%;overflow:hidden;">' +
    '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

(window as any).default = (): void => {
    loadCultureFiles();
    let editor: RichTextEditorUI = new RichTextEditorUI({
        value: FULL_FEATURED_CONTENT,
        clearFormatSettings: {
            clearInlineFormat: true,
            clearBlockFormat: true,
            clearProtectedFormat: true
        },
        toolbarSettings: {
            type: 'MultiRow',
            items: [ 'Undo', 'Redo', '|', 'AddComment', 'ViewComments', '|', 'VersionHistory', 'TrackChanges', '|', 'FindReplace', '|', 'Import', 'Export', '|',
                'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio', 'Table',
                'CodeBlock', 'HorizontalLine', 'Quote', 'Collapsible', '|', 'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
                'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor',
                'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'FormatPainter', 'ClearFormat', '|',
                'EmojiPicker', 'SourceCode', 'FullScreen', 'Print' ]
        },
        quickToolbarSettings: {
            table: [ 'Row', 'Column', 'MergeCells', '|', 'TableProperties', 'CellProperties', 'Styles', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|', 'Remove' ],
            text: [ 'AddComment', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', '|', 'FormatPainter', 'ClearFormat' ]
        },
        imageSettings: {
            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
            imageUrl: hostUrl + 'RichTextEditor/'
        },
        commentSettings: {
            user: {
                id: 'maria',
                name: 'Maria',
                color: '#6750A4',
                avatarUrl: 'src/rich-text-editor-ui/images/1.png'
            },
            documentId: 'comments-review'
        },
        trackChangesSettings: {
            user: {
                id: 'maria',
                name: 'Maria',
                color: '#6750A4',
                avatarUrl: 'src/rich-text-editor-ui/images/1.png'
            }
        },
        importExportSettings: {
            importWord: {
                serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord'
            },
            exportWord: {
                serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx',
                fileName: 'rich-text-editor-ui.docx'
            },
            exportPDF: {
                serviceUrl: hostUrl + 'api/RichTextEditor/ExportToPdf',
                fileName: 'rich-text-editor-ui.pdf'
            }
        },
         mentionSettings: {
            dataSource: mentionUsers,
            fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
            itemTemplate: userTemplate
        },
        placeholder:'Type something...',
        versionHistorySettings: {
            storage: new IndexedDbVersionHistoryStorage('rte-full-featured-sample'),
            documentId: 'full-featured-editing'
        },
        extensions: [standardExtension, trackChangesExtension, versionHistoryExtension, commentsExtension]
    });
    editor.appendTo('#editor');
};
