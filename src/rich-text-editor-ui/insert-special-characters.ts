import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { Dialog } from '@syncfusion/ej2-popups';
import { CommandExecutedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/common/command-catalog';

(window as any).default = (): void => {
    loadCultureFiles();
    let range: Range;
    let dialog: Dialog;
    let customBtn: any;
    let dialogCtn: any;
    let saveSelection: Range;
    let defaultRTE: RichTextEditorUI = new RichTextEditorUI({
        value: '<p style="margin-right:10px">The "Insert Special Characters" command is configured as the last item of the toolbar. Click on the command to show the special characters list, and then choose the character to be inserted in the editor through the public insertContent command.</p>',
        valueFormat: 'html',
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', '|',
                'Formats', 'Alignment', '|',
                'FontColor', 'BackgroundColor', '|',
                'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                'Link', 'Image', 'Table', '|',
                {
                    id: 'custom_tbar',
                    tooltipText: 'Insert Special Characters',
                    actionId: 'insertSpecialCharacters',
                    template: '<button class="e-tbar-btn e-btn" tabindex="-1" id="custom_tbar"  style="width:100%">'
                    + '<div class="e-tbar-btn-text" style="font-weight: 400;"> &#937;</div></button>'
                }, '|', 'Undo', 'Redo'
            ]

        },
        created: onCreate,
        commandExecuted: onCommandExecuted,
        extensions: [basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension]
    });
    defaultRTE.appendTo('#defaultRTE');

    function onCommandExecuted(args: CommandExecutedEventArgs): void {
        if (args.command === 'showSourceCode') {
            defaultRTE.toolbarModule.element.querySelector('#custom_tbar').parentElement.classList.add('e-overlay');
        } else if (args.command === 'hideSourceCode') {
            defaultRTE.toolbarModule.element.querySelector('#custom_tbar').parentElement.classList.remove('e-overlay');
        }
    }

    function onCreate(): void {
        customBtn = defaultRTE.element.querySelector('#custom_tbar') as HTMLElement;
        dialogCtn = document.getElementById('rteSpecial_char');
        // Initialization of Dialog
        dialog = new Dialog({
            header: 'Special Characters',
            content: dialogCtn,
            target: document.getElementById('rteSection'),
            showCloseIcon: false,
            isModal: true,
            width: '45%',
            height: 'auto',
            visible: false,
            overlayClick: dialogOverlay,
            buttons: [
                { buttonModel: { content: 'Insert', isPrimary: true }, click: onInsert },
                { buttonModel: { content: 'Cancel' }, click: dialogOverlay }
            ],
            created: onDialogCreate,
        });
        // Render initialized Dialog
        dialog.appendTo('#customTbarDialog');
        dialog.hide();

        customBtn.onclick = () => {
            defaultRTE.focusIn();
            dialog.element.style.display = '';
            let sel: Selection = window.getSelection();
            if (sel && sel.rangeCount > 0) {
                range = sel.getRangeAt(0);
            }
            saveSelection = range ? range.cloneRange() : null;
            dialog.show();
        };
    }

    function onDialogCreate(): void {
        let dialogCtn: HTMLElement = document.getElementById('rteSpecial_char');
        dialogCtn.onclick = (e: MouseEvent) => {
            let target: Element = e.target as Element;
            let activeEle: HTMLElement = dialog.element.querySelector('.char_block.e-active');
            if (target.classList.contains('char_block')) {
                target.classList.add('e-active');
                if (activeEle) {
                    activeEle.classList.remove('e-active');
                }
            }
        };
    }

    function onInsert(): void {
    const activeEle: HTMLElement = dialog.element.querySelector('.char_block.e-active');
        if (activeEle && saveSelection && defaultRTE.inputElement) {
            defaultRTE.focusIn();
            const select: Selection = window.getSelection();
            select.removeAllRanges();
            select.addRange(saveSelection);
            defaultRTE.commands().insertContent()
                .content(activeEle.textContent || '')
                .apply();
        }
        dialogOverlay();
    }

    function dialogOverlay(): void {
        let activeEle: HTMLElement = dialog.element.querySelector('.char_block.e-active');
        if (activeEle) {
            activeEle.classList.remove('e-active');
        }
        dialog.hide();
    }
};