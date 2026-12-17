import { loadCultureFiles } from '../common/culture-loader';
import { BeforeDialogCloseEventArgs, BeforeDialogOpenEventArgs, BeforeFileDropEventArgs, BeforeFileUploadEventArgs, BlurEventArgs, ChangeEventArgs, FileRemovingEventArgs, FileSelectedEventArgs, FileUploadFailedEventArgs, FileUploadSuccessEventArgs, FileUploadingEventArgs, FocusEventArgs, RichTextEditorUI, SlashCommandItemSelectArgs, standardExtension, ResizeStartEventArgs, ResizingEventArgs, ResizeStopEventArgs } from '@syncfusion/ej2-richtexteditor-ui';
import { Button } from '@syncfusion/ej2-buttons';
import { ToolbarItemClickedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/richtexteditor-ui/model/toolbar-settings';
import { BeforeCommandExecuteEventArgs, CommandExecutedEventArgs, BeforeKeyActionEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';

(window as any).default = (): void => {
    loadCultureFiles();
    const hostUrl: string = 'https://services.syncfusion.com/js/production/';

    const editor: RichTextEditorUI = new RichTextEditorUI({
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
                'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|',
                'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
                'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|',
                'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|',
                'Superscript', 'Subscript', '|', 'ClearFormat'
            ],
            itemClicked:itemClick,
        },
        slashCommandSettings: {
            itemSelect: slashCommandItemSelect
        },
        created: create,
        destroyed: destroyed,
        focus: focus,
        blur: blur,
        beforeCommandExecute: beforeCommandExecute,
        commandExecuted: commandExecuted,
        beforeKeyAction: beforeKeyAction,
        change: change,
        beforeDialogOpen: beforeDialogOpen,
        beforeDialogClose: beforeDialogClose,
        beforeFileUpload: beforeFileUpload,
        beforeFileDrop: beforeFileDrop,
        resizeStart: resizeStart,
        resizing: resizing,
        resizeStop: resizeStop,
        fileSelected: fileSelected,
        fileUploading: fileUploading,
        fileUploadFailed: fileUploadFailed,
        fileUploadSuccess: fileUploadSuccess,
        fileRemoving: fileRemoving,
        beforePasteCleanup: beforePasteCleanup,
        afterPasteCleanup: afterPasteCleanup,
        imageSettings: {
            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
            imageUrl: hostUrl + 'RichTextEditor/'
        },
        extensions: [standardExtension]
    });
    editor.appendTo('#editor');

    const clear: Button = new Button();
    clear.appendTo('#clear');

    document.getElementById('clear').onclick = () => {
        document.getElementById('EventLog').innerHTML = '';
    };

    function appendElement(html: string): void {
        const span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        const log: HTMLElement = document.getElementById('EventLog');
        log.insertBefore(span, log.firstChild);
    }

    function create(): void {
        appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
    }

    function destroyed(): void {
        appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
    }

    function focus(args: FocusEventArgs): void {
        appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
    }

    function blur(args: BlurEventArgs): void {
        appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
    }

    function beforeCommandExecute(args: BeforeCommandExecuteEventArgs): void {
        appendElement('<b>' + args.command + '</b> command is about to execute<hr>');
    }

    function commandExecuted(args: CommandExecutedEventArgs): void {
        appendElement('<b>' + args.command + '</b> command is executed with status <b>' + args.status + '</b><hr>');
    }

    function beforeKeyAction(args: BeforeKeyActionEventArgs): void {
        appendElement('<b>' + args.key + '</b> key action is about to run<hr>');
    }

    function change(args: ChangeEventArgs): void {
        appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
    }

    function itemClick(args: ToolbarItemClickedEventArgs): void {
        appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + args.item?.id + ')<hr>');
    }

    function beforeDialogOpen(args: BeforeDialogOpenEventArgs): void {
        appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
    }

    function beforeDialogClose(args: BeforeDialogCloseEventArgs): void {
        appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
    }

    function beforeFileUpload(args: BeforeFileUploadEventArgs): void {
        appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
    }

    function beforeFileDrop(args: BeforeFileDropEventArgs): void {
        appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
    }

    function slashCommandItemSelect(args: SlashCommandItemSelectArgs): void {
        appendElement('Rich Text Editor UI <b>slashCommandItemSelect</b> event called<hr>');
    }

    function fileSelected(args: FileSelectedEventArgs): void {
        appendElement('Rich Text Editor UI <b>fileSelected</b> event called<hr>');
    }

    function fileUploading(args: FileUploadingEventArgs): void {
        appendElement('Rich Text Editor UI <b>fileUploading</b> event called<hr>');
    }

    function fileUploadSuccess(args: FileUploadSuccessEventArgs): void {
        appendElement('Rich Text Editor UI <b>fileUploadSuccess</b> event called<hr>');
    }

    function fileUploadFailed(args: FileUploadFailedEventArgs): void {
        appendElement('Rich Text Editor UI <b>fileUploadFailed</b> event called<hr>');
    }

    function fileRemoving(args: FileRemovingEventArgs): void {
        appendElement('Rich Text Editor UI <b>fileRemoving</b> event called<hr>');
    }
    function beforePasteCleanup(): void {
        appendElement('Rich Text Editor UI <b>beforePasteCleanup</b> event called<hr>');
    }

    function afterPasteCleanup(): void {
        appendElement('Rich Text Editor UI <b>afterPasteCleanup</b> event called<hr>');
    }

    function resizeStart(args: ResizeStartEventArgs): void {
        appendElement('Rich Text Editor UI <b>resizeStart</b> event called<hr>');
    }

    function resizing(args: ResizingEventArgs): void {
        appendElement('Rich Text Editor UI <b>resizing</b> event called<hr>');
    }

    function resizeStop(args: ResizeStopEventArgs): void {
        appendElement('Rich Text Editor UI <b>resizeStop</b> event called<hr>');
    }
};