import { loadCultureFiles } from '../common/culture-loader';
/**
 * Default Barcode sample
 */

import { PDF417Generator, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { TextPosition, Alignment, PDF417ErrorCorrectionLevel, PDF417CompactionMode } from '@syncfusion/ej2-barcode-generator/src/barcode/enum/enum';
import { TextBox, NumericTextBox, ChangedEventArgs } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: PDF417Generator;
// tslint:disable-next-line:max-func-body-length
(window as any).default = (): void => {
    loadCultureFiles();

    let invalidMessage: HTMLElement = document.getElementById('invalid-message_pdf417');

    function showInvalid(args: ValidateEvent): void {
        invalidMessage.textContent = args.message;
        invalidMessage.classList.add('visible');
    }

    function hideInvalid(): void {
        invalidMessage.textContent = '';
        invalidMessage.classList.remove('visible');
    }

    barcode = new PDF417Generator({
        mode: 'SVG',
        value: 'INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE',
        displayText: { text: 'Inventory Tag', visibility: true },
        errorCorrectionLevel: PDF417ErrorCorrectionLevel.Auto,
        compactionMode: 'Auto',
        columns: 4,
        rows: 31,
        width: '400px',
        height: '300px',
        invalid: showInvalid,
    });
    barcode.appendTo('#barcode_pdf417');

    function applyRowsAndColumns(rows: number, columns: number): void {
        hideInvalid();
        // 1 and 2 are inside the input range but are not valid PDF417 row counts.
        if (rows === 1 || rows === 2) {
            showInvalid({ message: 'The number of rows must be 0 (auto) or 3-90, and enough to hold the value.' });
            return;
        }
        // Each axis can be in range while the symbol still exceeds 928 codewords.
        if (rows > 0 && columns > 0 && rows * columns > 928) {
            showInvalid({ message: 'Rows x columns must not exceed 928 codewords.' });
            return;
        }
        barcode.rows = rows;
        barcode.columns = columns;
    }

    let barcodeValue: TextBox = new TextBox({
        value: 'INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE',
        change: (args: ChangedEventArgs) => {
            hideInvalid();
            barcode.value = args.value.toString();
            barcode.dataBind();
        }
    });
    barcodeValue.appendTo('#barcodeValue_pdf417');

    let rowsInput: NumericTextBox = new NumericTextBox({
        enabled: true, format: '###',
        value: 31, step: 1, min: 0, max: 90,
        change: (args: NumericChangeEventArgs) => {
            applyRowsAndColumns(args.value, barcode.columns);
        }
    });
    rowsInput.appendTo('#rows_pdf417');

    let columnsInput: NumericTextBox = new NumericTextBox({
        enabled: true, format: '###',
        value: 4, step: 1, min: 0, max: 30,
        change: (args: NumericChangeEventArgs) => {
            applyRowsAndColumns(barcode.rows, args.value);
        }
    });
    columnsInput.appendTo('#columns_pdf417');

    let barcodeWidth: NumericTextBox = new NumericTextBox({
        enabled: true, format: '###.##',
        value: 400, step: 2, min: 350, max: 450,
        change: (args: NumericChangeEventArgs) => {
            barcode.width = args.value.toString();
        }
    });
    barcodeWidth.appendTo('#width_pdf417');

    let barcodeHeight: NumericTextBox = new NumericTextBox({
        enabled: true, format: '###.##',
        value: 300, step: 2, min: 250, max: 350,
        change: (args: NumericChangeEventArgs) => {
            barcode.height = args.value.toString();
        }
    });
    barcodeHeight.appendTo('#height_pdf417');

    let textVisibility: CheckBox = new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.displayText.visibility = args.checked;
        }
    });
    textVisibility.appendTo('#textVisibility_pdf417');

    let isCompact: CheckBox = new CheckBox({
        checked: false,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.isCompact = args.checked;
        }
    });
    isCompact.appendTo('#isCompact_pdf417');

    let bgColor: ColorPicker = new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => {
            barcode.backgroundColor = args.currentValue.hex;
        }
    });
    bgColor.appendTo('#bgColor_pdf417');

    let foreColor: ColorPicker = new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => {
            barcode.foreColor = args.currentValue.hex;
        }
    });
    foreColor.appendTo('#foreColor_pdf417');

    let rowHeightRatio: NumericTextBox = new NumericTextBox({
        enabled: true, format: '###.##',
        value: 3, step: 1,
        min: 3, max: 10,
        change: (args: NumericChangeEventArgs) => {
            barcode.rowHeightRatio = args.value;
        }
    });
    rowHeightRatio.appendTo('#rowHeightRatio_pdf417');

    //Error correction level collection
    let errorCorrectionLevel: { [key: string]: Object }[] = [
        { value: 'Auto', text: 'Auto' },
        { value: 'Level0', text: 'Level 0' },
        { value: 'Level1', text: 'Level 1' },
        { value: 'Level2', text: 'Level 2' },
        { value: 'Level3', text: 'Level 3' },
        { value: 'Level4', text: 'Level 4' },
        { value: 'Level5', text: 'Level 5' },
        { value: 'Level6', text: 'Level 6' },
        { value: 'Level7', text: 'Level 7' },
        { value: 'Level8', text: 'Level 8' },
    ];

    let errorCorrection: DropDownList = new DropDownList({
        dataSource: errorCorrectionLevel,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => {
            hideInvalid();
            barcode.errorCorrectionLevel = PDF417ErrorCorrectionLevel[args.itemData.value.toString()];
        }
    });
    errorCorrection.appendTo('#errorCorrection_pdf417');

    //Compaction mode collection
    let compactionModeData: { [key: string]: Object }[] = [
        { value: 'Auto', text: 'Auto' },
        { value: 'Text', text: 'Text' },
        { value: 'Numeric', text: 'Numeric' },
        { value: 'Byte', text: 'Byte' },
    ];

    let compactionModeDropDown: DropDownList = new DropDownList({
        dataSource: compactionModeData,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => {
            hideInvalid();
            barcode.compactionMode = args.itemData.value.toString() as PDF417CompactionMode;
        }
    });
    compactionModeDropDown.appendTo('#compactionMode_pdf417');

    let displayText: TextBox = new TextBox({
        value: 'Inventory Tag',
        change: (args: any) => {
            barcode.displayText.text = args.value.toString();
        }
    });
    displayText.appendTo('#displayText_pdf417');

    const downloadButton = new Button({});
    downloadButton.appendTo('#downloadBtn_pdf417');
    document.getElementById('downloadBtn_pdf417').onclick = function () {
        barcode.exportImage("PDF417", 'PNG');
    };

    const sizeModeData: { [key: string]: Object }[] = [
        { value: 'Fit', text: 'Fit' },
        { value: 'XDimension', text: 'XDimension' }
    ];

    const xDimensionTextBox: NumericTextBox = new NumericTextBox({
        format: '###.##',
        value: 2,
        step: 1,
        min: 1,
        change: (args: NumericChangeEventArgs) => {
            if (args.value === null) {
                return;
            }
            barcode.setProperties({ xDimension: Number(args.value) });
            barcode.refresh();
        }
    });
    xDimensionTextBox.appendTo('#xDimension_pdf417');

    const sizeModeDropDown: DropDownList = new DropDownList({
        dataSource: sizeModeData,
        fields: { value: 'value', text: 'text' },
        value: 'Fit',
        change: (args: ChangeEventArgs) => {
            barcode.setProperties({
                sizeMode: args.value as any,
                xDimension: Number(xDimensionTextBox.value)
            });
            barcode.refresh();
        }
    });
    sizeModeDropDown.appendTo('#sizeMode_pdf417');
};
