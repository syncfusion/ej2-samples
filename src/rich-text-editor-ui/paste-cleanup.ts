import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { PASTE_CLEANUP_CONTENT } from './paste-cleanup-content';

(window as any).default = (): void => {
    loadCultureFiles();
    const editor: RichTextEditorUI = new RichTextEditorUI({
        value: PASTE_CLEANUP_CONTENT,
        pasteCleanupSettings: { prompt: true, plainText: false, keepFormat: false },
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
            ]
        },
        extensions: [standardExtension]
    });
    editor.appendTo('#defaultRTE');

    const formatOption: DropDownList = new DropDownList({
        dataSource: [{ text: 'Prompt', value: 'prompt' }, { text: 'Plain Text', value: 'plainText' }, { text: 'Keep Format', value: 'keepFormat' }, { text: 'Clean Format', value: 'cleanFormat' }],
        fields: { text: 'text', value: 'value' }, value: 'prompt', popupHeight: '200px',
        change: (args: ChangeEventArgs): void => {
            const value: string = args.value as string;
            editor.pasteCleanupSettings.prompt = value === 'prompt';
            editor.pasteCleanupSettings.plainText = value === 'plainText';
            editor.pasteCleanupSettings.keepFormat = value === 'keepFormat';
            editor.dataBind();
        }
    });
    formatOption.appendTo('#formattingOption');

    const bindSettingInput = (elementId: string, settingsProperty: 'deniedTags' | 'deniedAttrs'): void => {
        (document.getElementById(elementId) as HTMLInputElement).addEventListener('blur', (event: FocusEvent): void => {
            const value: string = (event.target as HTMLInputElement).value.trim();
            if (value) {
                editor.pasteCleanupSettings[settingsProperty] = value.split(',').map((item: string) => item.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
                editor.dataBind();
            }
        });
    };
    bindSettingInput('deniedTags', 'deniedTags');
    bindSettingInput('deniedAttributes', 'deniedAttrs');
};
