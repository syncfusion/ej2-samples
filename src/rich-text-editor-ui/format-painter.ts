import { loadCultureFiles } from '../common/culture-loader';
import {
    RichTextEditorUI, basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
    imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension, fontColorExtension,
    backgroundColorExtension
} from '@syncfusion/ej2-richtexteditor-ui';
import { FORMAT_PAINTER_CONTENT } from './format-painter-content';

/**
 * Reads a text box value by element id.
 *
 * @param {string} id - Element id of the text box.
 * @returns {string} Trimmed value.
 */
const readInput: (id: string) => string = (id: string): string =>
    (document.getElementById(id) as HTMLInputElement).value.trim();

/**
 * Splits a comma separated value into names.
 *
 * @param {string} value - Comma separated value.
 * @returns {string[]} Non-empty names.
 */
const parseList: (value: string) => string[] = (value: string): string[] =>
    value.split(',').map((item: string): string => item.trim()).filter((item: string): boolean => item.length > 0);

/**
 * Parses `mark:attribute` pairs into the attribute map of a filter.
 *
 * @param {string} value - Comma separated `mark:attribute` pairs.
 * @returns {Record<string, string[]>} Attribute keys per mark name.
 */
const parseAttributes: (value: string) => Record<string, string[]> = (value: string): Record<string, string[]> => {
    const attributes: Record<string, string[]> = {};
    parseList(value).forEach((entry: string): void => {
        const separator: number = entry.indexOf(':');
        if (separator > 0) {
            const name: string = entry.substring(0, separator).trim();
            attributes[name] = (attributes[name] || []).concat(entry.substring(separator + 1).trim());
        }
    });
    return attributes;
};

/**
 * Builds an include or exclude filter from the text boxes with the given prefix.
 * Empty parts are left out, so they do not restrict the Format Painter.
 *
 * @param {string} prefix - `include` or `exclude`.
 * @returns {Object} Filter with the marks, blocks and attributes that were entered.
 */
const readFilter: (prefix: string) => Object = (prefix: string): Object => {
    const filter: Record<string, Object> = {};
    const marks: string[] = parseList(readInput(prefix + 'Marks'));
    const blocks: string[] = parseList(readInput(prefix + 'Blocks'));
    const attributes: Record<string, string[]> = parseAttributes(readInput(prefix + 'Attributes'));
    if (marks.length > 0) {
        filter.marks = marks;
    }
    if (blocks.length > 0) {
        filter.blocks = blocks;
    }
    if (Object.keys(attributes).length > 0) {
        filter.attributes = attributes;
    }
    return filter;
};

(window as any).default = (): void => {
    loadCultureFiles();
    let editor: RichTextEditorUI = null;

    /**
     * Creates the editor with the current Format Painter settings.
     *
     * @param {Object} value - Document to show.
     * @returns {RichTextEditorUI} The created editor.
     */
    const createEditor: (value: Object) => RichTextEditorUI = (value: Object): RichTextEditorUI => {
        const formatPainterEditor: RichTextEditorUI = new RichTextEditorUI({
            value: value as RichTextEditorUI['value'],
            toolbarSettings: {
                items: [
                    'FormatPainter', '|', 'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'Quote', 'BulletList', 'NumberedList', 'Checklist', '|',
                    'Indent', 'Outdent', '|', 'Link', 'Image', 'Table', '|', 'InlineCode', 'SourceCode', '|',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor'
                ]
            },
            formatPainterSettings: {
                include: readFilter('include'),
                exclude: readFilter('exclude')
            },
            extensions: [
                basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
                imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension,
                fontColorExtension, backgroundColorExtension
            ]
        });
        formatPainterEditor.appendTo('#defaultRTE');
        return formatPainterEditor;
    };

    editor = createEditor(FORMAT_PAINTER_CONTENT);

    document.getElementById('applySettings').addEventListener('click', (): void => {
        // The Format Painter settings are read when the extension is bound, so the editor is re-created with the current content.
        const content: RichTextEditorUI['value'] = editor.getDocument() as RichTextEditorUI['value'];
        editor.destroy();
        editor = createEditor(content);
    });
};
