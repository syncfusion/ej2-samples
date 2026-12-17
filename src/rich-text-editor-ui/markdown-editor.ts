import { loadCultureFiles } from '../common/culture-loader';
import { Browser } from '@syncfusion/ej2-base';
import { RichTextEditorUI, basicExtension, markdownExtension, importExportExtension, codeBlockExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { Splitter } from '@syncfusion/ej2-layouts';
import { ToastUtility } from '@syncfusion/ej2-notifications';
import * as CodeMirror from 'codemirror';
import 'codemirror/mode/markdown/markdown';

(window as any).default = (): void => {
    loadCultureFiles();
    let codeMirrorObj: CodeMirror.Editor | undefined;
    // Initialize Splitter
    const splitObj = new Splitter({
        height: '450px',
        width: '100%',
        paneSettings: [
            { resizable: true, size: '50%', min: '40%' },
            { min: '40%' }
        ],
        created: handleSplitterCreated
    });
    splitObj.appendTo('#markdown-editor-splitter');

    // Initialize RichTextEditorUI
    const editor = new RichTextEditorUI({
        height: '100%',
        valueFormat: 'markdown',
        value:
            '### Markdown Editor\n\n' +
            'Create and format content using the Rich Text Editor and view the corresponding Markdown source in real time.\n\n' +
            '#### Editing features\n\n' +
            '- Format text using **bold**, *italic*, and ~~strikethrough~~.\n' +
            '- Insert lists, links, images, and tables.\n\n' +
            'Use **Import Markdown** to load a Markdown file and **Export Markdown** to download the editor content.',
        toolbarSettings: {
            enableFloating: false,
            items: [
                'Undo', 'Redo',
                '|', 'Bold', 'Italic', 'Strikethrough',
                '|', 'Formats',
                'NumberedList', 'BulletList', 'Checklist',
                '|', 'Link', 'Image', 'Table', 'CodeBlock', '|',
                'ImportMarkdown', 'ExportMarkdown'
            ]
        },
        importExportSettings: {
            exportMarkdown: {
                fileName: 'markdown-editor.md'
            }
        },
        saveInterval: 1,
        commandExecuted: syncEditorToCodeMirror,
        change: syncEditorToCodeMirror,
        created: initializeCodeMirror,
        extensions: [
            basicExtension,
            markdownExtension,
            importExportExtension,
            codeBlockExtension,
            imageExtension,
            tableExtension,
            checklistExtension
        ]
    });
    editor.appendTo('#editor');

    function initializeCodeMirror(): void {
        syncEditorToCodeMirror();
    }

    function syncEditorToCodeMirror(): void {
        const sourceCodeContainer = document.querySelector<HTMLElement>('.markdown-editor-source-pane');
        if (!sourceCodeContainer) {
            return;
        }
        const rteMarkdown = editor.getMarkdown();
        if (!codeMirrorObj) {
            codeMirrorObj = CodeMirror(sourceCodeContainer, {
                value: rteMarkdown,
                lineNumbers: true,
                mode: 'markdown',
                lineWrapping: true,
                readOnly: true
            });
        } else if (codeMirrorObj.getValue() !== rteMarkdown) {
            const cursor = codeMirrorObj.getCursor();
            codeMirrorObj.setValue(rteMarkdown);
            codeMirrorObj.setCursor(cursor);
        }
    }

    function handleSplitterCreated(): void {
        if (Browser.isDevice) {
            splitObj.orientation = 'Vertical';
            const headerElement = document.querySelector<HTMLElement>('.markdown-editor-header');
            if (headerElement) {
                headerElement.style.width = 'auto';
            }
        }
    }

    function copyMarkdownToClipboard(): void {
        const markdown = codeMirrorObj ? codeMirrorObj.getValue() : editor.getMarkdown();
        navigator.clipboard.writeText(markdown).then(function () {
            ToastUtility.show({
                title: 'Success',
                icon: 'e-icons e-check',
                content: 'Content copied successfully.',
                position: { X: 'Right' },
                cssClass: 'e-toast-info'
            });
        }).catch(function () {
            ToastUtility.show({
                title: 'Error',
                content: 'Failed to copy content.',
                position: { X: 'Right' }
            });
        });
    }
    const copyBtn = document.getElementById('copyMarkdownBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', copyMarkdownToClipboard);
    }
};
