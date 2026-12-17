import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, alignmentExtension, backgroundColorExtension,
                clearFormatExtension, fontColorExtension, imageExtension, tableExtension,
                checklistExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage } from '@syncfusion/ej2-richtexteditor-ui';
import { DropDownList, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { VERSION_HISTORY_CONTENT } from './version-history-content';

/** A team member who can save and restore versions. */
interface SampleUser {
    [key: string]: Object;
    userId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

const users: SampleUser[] = [
    {
        userId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: 'src/rich-text-editor-ui/images/3.png'
    },
    {
        userId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: 'src/rich-text-editor-ui/images/1.png'
    },
    {
        userId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: 'src/rich-text-editor-ui/images/9.png'
    }
];

/** User template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
const userTemplate: string = '<div style="align-items: center; display: flex; gap: 8px; line-height: 30px; padding-left: 8px;">' +
    '<span style="background: ${theme}; border-radius: 50%; display: inline-flex; flex-shrink: 0; height: 24px; overflow: hidden; position: relative; width: 24px;">' +
    '<span style="align-items: center; color: #fff; display: flex; font-size: 11px; font-weight: 600; height: 100%; justify-content: center; width: 100%;">${initials}</span>' +
    '<img src="${avatarUrl}" alt="" onerror="this.remove()" style="height: 100%; left: 0; object-fit: cover; position: absolute; top: 0; width: 100%;" /></span>' +
    '<span>${displayName}</span></div>';

(window as any).default = (): void => {
    loadCultureFiles();
    const storage: IndexedDbVersionHistoryStorage = new IndexedDbVersionHistoryStorage('rte-version-history-sample');

    const editor: RichTextEditorUI = new RichTextEditorUI({
        value: VERSION_HISTORY_CONTENT,
        toolbarSettings: {
            items: [
                'VersionHistory', '|', 'Bold', 'Italic', 'Underline', '|',
                'FontColor', 'BackgroundColor', '|',
                'Formats', 'Alignment', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                'Link', 'Image', 'Table', '|',
                'ClearFormat', '|',
                'Undo', 'Redo'
            ]
        },
        height: 560,
        extensions: [basicExtension, alignmentExtension, backgroundColorExtension,
                clearFormatExtension, fontColorExtension, imageExtension, tableExtension,
                checklistExtension, versionHistoryExtension],
        versionHistorySettings: {
            storage: storage,
            documentId: 'release-notes',
            user: { id: users[0].userId, name: users[0].displayName }
        }
    });
    editor.appendTo('#editor');

    const userList: DropDownList = new DropDownList({
        dataSource: users,
        fields: { text: 'displayName', value: 'userId' },
        value: users[0].userId,
        valueTemplate: userTemplate,
        itemTemplate: userTemplate,
        width: 240,
        change: (args: DropDownChangeEventArgs): void => {
            // The user is read for every new version, so the editor does not need to be re-created.
            const selected: SampleUser = users.filter((item: SampleUser): boolean => item.userId === String(args.value))[0];
            editor.versionHistorySettings.user = { id: selected.userId, name: selected.displayName };
            editor.dataBind();
        }
    });
    userList.appendTo('#user');
};
