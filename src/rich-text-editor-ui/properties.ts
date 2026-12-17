import { loadCultureFiles } from '../common/culture-loader';
import { FullScreenMode, RichTextEditorUI, ValueFormat, basicExtension, fullScreenExtension, markdownExtension, backgroundColorExtension, fontColorExtension, imageExtension, videoExtension, tableExtension, checklistExtension, audioExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { CheckBox, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { DropDownList, ChangeEventArgs as DropdownListChangeEventArgs } from '@syncfusion/ej2-dropdowns';

(window as any).default = (): void => {
    loadCultureFiles();
    const propertiesRTE: RichTextEditorUI = new RichTextEditorUI({
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Video', 'Audio', 'Table', '|', 'Undo', 'Redo', 'FullScreen'
            ]
        },
        value: '<p>Welcome to Rich Text Editor</p>',
        valueFormat: 'html',
        fullScreenMode: 'fullView',
        enablePersistence: true,
        saveInterval: 100,
        change: (): void => {
            log(propertiesRTE.value);
        },
        extensions: [basicExtension, videoExtension, audioExtension, fullScreenExtension, markdownExtension, backgroundColorExtension, fontColorExtension, imageExtension, videoExtension, tableExtension, checklistExtension]
    });
    propertiesRTE.appendTo('#editor');

    const output: HTMLElement =
        document.getElementById('value-format-output') as HTMLElement;

    const log = (value: unknown): void => {
        const text: string = value === undefined || value === null
            ? String(value)
            : typeof value === 'string'
                ? value
                : JSON.stringify(value, null, 2);

        output.textContent = text;
    };

    const valueFormatData: { [key: string]: Object }[] = [
        { text: 'HTML', value: 'html' },
        { text: 'JSON', value: 'json' },
        { text: 'MARKDOWN', value: 'markdown' }
    ];

    const valueFormatDropdown: DropDownList = new DropDownList({
        dataSource: valueFormatData,
        fields: { text: 'text', value: 'value' },
        value: 'html',
        popupHeight: '150px',
        floatLabelType: 'Auto',
        change: (args: DropdownListChangeEventArgs) => {
            const currentValue: string = propertiesRTE.value as string;
            propertiesRTE.valueFormat = args.value as ValueFormat;
            propertiesRTE.value = currentValue;
            propertiesRTE.dataBind();

            log(propertiesRTE.value);
        }
    });
    valueFormatDropdown.appendTo('#valueFormat');

    const enabledCheckbox: CheckBox = new CheckBox({
        checked: true,
        label: 'Enabled',
        change: (args: ChangeEventArgs) => {
            propertiesRTE.enabled = (args as any).checked;
        }
    });
    enabledCheckbox.appendTo('#enabled');

    const readOnlyCheckbox: CheckBox = new CheckBox({
        checked: false,
        label: 'ReadOnly',
        change: (args: ChangeEventArgs) => {
            propertiesRTE.readOnly = (args as any).checked;
        }
    });
    readOnlyCheckbox.appendTo('#readOnly');

    const enableRTLCheckbox: CheckBox = new CheckBox({
        checked: false,
        label: 'Enable RTL',
        change: (args: ChangeEventArgs) => {
            propertiesRTE.enableRtl = (args as any).checked;
        }
    });
    enableRTLCheckbox.appendTo('#enableRTL');

    const enablePersistenceCheckbox: CheckBox = new CheckBox({
        checked: true,
        label: 'Enable Persistence',
        change: (args: ChangeEventArgs) => {
            const checked: boolean = (args as any).checked;
            propertiesRTE.enablePersistence = checked;
            propertiesRTE.dataBind();
        }
    });
    enablePersistenceCheckbox.appendTo('#enablePersistence');
    log(propertiesRTE.value);
    const fullScreenModeData: { text: string; value: FullScreenMode }[] = [
        { text: 'Full View', value: 'fullView' },
        { text: 'Document', value: 'document' }
    ];

    const fullScreenModeDropdown: DropDownList = new DropDownList({
        dataSource: fullScreenModeData,
        fields: { text: 'text', value: 'value' },
        value: 'fullView',
        popupHeight: '150px',
        floatLabelType: 'Auto',

        change: (args: DropdownListChangeEventArgs): void => {
            propertiesRTE.fullScreenMode = args.value as FullScreenMode;
            propertiesRTE.dataBind();
        }
    });

    fullScreenModeDropdown.appendTo('#fullScreenMode');
};
