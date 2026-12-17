import { loadCultureFiles } from '../common/culture-loader';
import {
    RichTextEditorUI, basicExtension, alignmentExtension, mentionExtension, trackChangesExtension,
    tableExtension, imageExtension, fontColorExtension, backgroundColorExtension, checklistExtension,
    calloutExtension, codeBlockExtension,
    TrackChangeAction, TrackedChangeView, fontSizeExtension, fontFamilyExtension,
    BeforeSidebarOpenEventArgs, BeforeSidebarCloseEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';
import { DropDownList, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBox, ChangeEventArgs as CheckBoxChangeEventArgs } from '@syncfusion/ej2-buttons';
import { TRACK_CHANGES_CONTENT } from './track-changes-content';
import { CommandExecutedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';

/** An author of the sample. Names, profile images and colours are resolved through the mention data source. */
interface SampleAgent {
    [key: string]: Object;
    agentId: string;
    displayName: string;
    initials: string;
    theme: string;
    avatarUrl: string;
}

const agents: SampleAgent[] = [
    {
        agentId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: 'src/rich-text-editor-ui/images/3.png'
    },
    {
        agentId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: 'src/rich-text-editor-ui/images/1.png'
    },
    {
        agentId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: 'src/rich-text-editor-ui/images/9.png'
    }
];

/** Author template for the dropdown. The initials show behind the image, and the image is removed if it fails to load. */
const userTemplate: string = '<div class="tc-user"><span class="tc-avatar" style="background: ${theme}">' +
    '<span class="tc-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
    '<span>${displayName}</span></div>';

(window as any).default = (): void => {
    loadCultureFiles();
    let editor: RichTextEditorUI = null;
    // Re-creating the editor on an author switch closes its sidebar, so the open state is kept here.
    let isChangesPanelOpen: boolean = false;
    // Re-creating the editor on an author switch resets tracking, so the on/off state is kept here.
    // It is updated only from the commandExecuted event, so it always matches the editor.
    let isTrackingOn: boolean = false;

    /**
     * Returns the sample author with the given id.
     *
     * @param {string} id - Author id.
     * @returns {SampleAgent} The author.
     */
    const agentOf: (id: string) => SampleAgent = (id: string): SampleAgent =>
        agents.filter((item: SampleAgent): boolean => item.agentId === id)[0];

    /**
     * Allows accepting any change, and discarding only when the reviewer option is ticked.
     *
     * @param {TrackedChangeView} change - Change being resolved.
     * @param {TrackChangeAction} action - Requested action.
     * @returns {boolean} Whether the action is allowed.
     */
    const canResolve: (change: TrackedChangeView, action: TrackChangeAction) => boolean =
        (change: TrackedChangeView, action: TrackChangeAction): boolean => action === 'accept' || reviewerBox.checked;

    /**
     * Renders the editor for the selected author. The author is read when the extension is bound,
     * so switching the author re-creates the editor from the current document.
     *
     * @param {Object} value - Document to show.
     * @returns {void}
     */
    const render: (value: Object) => void = (value: Object): void => {
        const agent: SampleAgent = agentOf(String(userList.value));
        if (editor) {
            editor.destroy();
        }
        editor = new RichTextEditorUI({
            extensions: [
                basicExtension, alignmentExtension, mentionExtension, trackChangesExtension, tableExtension, imageExtension,
                fontColorExtension, backgroundColorExtension, checklistExtension, calloutExtension, codeBlockExtension,
                fontSizeExtension, fontFamilyExtension
            ],
            toolbarSettings: {
                items: ['TrackChanges', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Table', 'Image', '|',
                    'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'Callout', 'Quote', 'CodeBlock']
            },
            value: value as RichTextEditorUI['value'],
            height: 560,
            beforeSidebarOpen: (args: BeforeSidebarOpenEventArgs): void => {
                if (args.panelId === 'trackChanges') {
                    isChangesPanelOpen = true;
                }
            },
            beforeSidebarClose: (args: BeforeSidebarCloseEventArgs): void => {
                if (args.panelId === 'trackChanges') {
                    isChangesPanelOpen = false;
                }
            },
            commandExecuted: (args: CommandExecutedEventArgs): void => {
                if (args.command === 'enableTrackChanges' || args.command === 'disableTrackChanges') {
                    isTrackingOn = args.command === 'enableTrackChanges';
                }
            },
            mentionSettings: {
                dataSource: agents,
                fields: { text: 'displayName', value: 'agentId', color: 'theme', avatarUrl: 'avatarUrl' }
            },
            trackChangesSettings: {
                user: { id: agent.agentId, name: agent.displayName, color: agent.theme, avatarUrl: agent.avatarUrl },
                canResolve: canResolve
            }
        });
        editor.appendTo('#editor');
        if (isTrackingOn) {
            editor.ui.trackChanges.enableTrackChanges();
        }
        // Read-only is applied after tracking is restored, because the editor ignores enable while read-only.
        editor.readOnly = readOnlyBox.checked;
        if (isChangesPanelOpen) {
            editor.ui.trackChanges.showChangesPanel();
        }
    };

    const userList: DropDownList = new DropDownList({
        dataSource: agents,
        fields: { text: 'displayName', value: 'agentId' },
        value: 'selma-rose',
        valueTemplate: userTemplate,
        itemTemplate: userTemplate,
        width: 240,
        change: (args: DropDownChangeEventArgs): void => {
            render(editor.getDocument());
        }
    });
    userList.appendTo('#user');

    const readOnlyBox: CheckBox = new CheckBox({
        label: 'Read-only',
        checked: false,
        change: (args: CheckBoxChangeEventArgs): void => {
            editor.readOnly = args.checked;
        }
    });
    readOnlyBox.appendTo('#readonly');

    const reviewerBox: CheckBox = new CheckBox({
        label: 'Can discard changes',
        checked: true,
        change: (): void => {
            // A new canResolve function refreshes the Discard buttons on the cards.
            editor.trackChangesSettings.canResolve = canResolve;
            editor.dataBind();
        }
    });
    reviewerBox.appendTo('#reviewer');

    render(TRACK_CHANGES_CONTENT);
};
