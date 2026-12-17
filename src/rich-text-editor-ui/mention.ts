import { loadCultureFiles } from '../common/culture-loader';
import {
    RichTextEditorUI, basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension
} from '@syncfusion/ej2-richtexteditor-ui';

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
const userTemplate: string = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:28px;height:28px;min-width:28px;border-radius:50%;overflow:hidden;">' +
    '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

(window as any).default = (): void => {
    loadCultureFiles();
    const editor: RichTextEditorUI = new RichTextEditorUI({
        value:
            '<h3>Mention in Modern Rich Text Editor</h3>' +
            '<p>Hello <span data-mention-id="maria">@Maria Garcia</span>, welcome to the mention demo of the Modern Rich Text Editor.</p>' +
            '<p>Type @ and select a user from the suggestion list to mention them.</p>',
        valueFormat: 'html',
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|',
                'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                'Formats', 'Quote', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Table', '|',
                'InlineCode', 'SourceCode'
            ]
        },
        mentionSettings: {
            dataSource: mentionUsers,
            fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
            popupWidth: '200px',
            itemTemplate: userTemplate
        },
        extensions: [basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension]
    });
    editor.appendTo('#editor');
};
