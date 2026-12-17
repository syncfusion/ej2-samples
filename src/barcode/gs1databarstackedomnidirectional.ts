import { loadCultureFiles } from '../common/culture-loader';
/**
 * GS1 DataBar Stacked Omnidirectional Barcode Sample
 */

import { BarcodeGenerator, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { TextBox, NumericTextBox } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: BarcodeGenerator;

(window as any).default = (): void => {
    loadCultureFiles();

    barcode = new BarcodeGenerator({
        width: '300px',
        height: '250px',
        type: 'GS1DataBarStackedOmnidirectional',
        value: '12345678901231',
        displayText: { visibility: true, text: 'Compact Retail Scanning' },
        backgroundColor: '#ffffff',
        foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        mode: 'SVG',
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) {
                errorElement.textContent = args.message;
                errorElement.style.display = 'block';
            }
        }
    });
    barcode.appendTo('#barcode_gs1databarstackedomnidirectional');

    let barcodeValue: TextBox = new TextBox({
        value: '12345678901231',
        change: (args: any) => {
            barcode.value = args.value.toString();
            clearErrorMessage();
        }
    });
    barcodeValue.appendTo('#barcodeValue_gs1databarstackedomnidirectional');

    let barcodeWidth: NumericTextBox = new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => {
            if (args.value > 0) {
                barcode.width = args.value + 'px';
                clearErrorMessage();
            }
        }
    });
    barcodeWidth.appendTo('#width_gs1databarstackedomnidirectional');

    let barcodeHeight: NumericTextBox = new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => {
            if (args.value > 0) {
                barcode.height = args.value + 'px';
                clearErrorMessage();
            }
        }
    });
    barcodeHeight.appendTo('#height_gs1databarstackedomnidirectional');

    let displayText: TextBox = new TextBox({
        value: 'Compact Retail Scanning',
        change: (args: any) => {
            barcode.displayText.text = args.value.toString();
            clearErrorMessage();
        }
    });
    displayText.appendTo('#displayText_gs1databarstackedomnidirectional');

    let textVisibility: CheckBox = new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.displayText.visibility = args.checked;
            clearErrorMessage();
        }
    });
    textVisibility.appendTo('#textVisibility_gs1databarstackedomnidirectional');

    let svgMode: CheckBox = new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.mode = args.checked ? 'SVG' : 'Canvas';
            clearErrorMessage();
        }
    });
    svgMode.appendTo('#svgMode_gs1databarstackedomnidirectional');

    let bgColor: ColorPicker = new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => {
            barcode.backgroundColor = args.currentValue.hex;
            clearErrorMessage();
        }
    });
    bgColor.appendTo('#bgColor_gs1databarstackedomnidirectional');

    let foreColor: ColorPicker = new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => {
            barcode.foreColor = args.currentValue.hex;
            clearErrorMessage();
        }
    });
    foreColor.appendTo('#foreColor_gs1databarstackedomnidirectional');

    let marginLeft: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.left = args.value;
            clearErrorMessage();
        }
    });
    marginLeft.appendTo('#marginLeft_gs1databarstackedomnidirectional');

    let marginRight: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.right = args.value;
            clearErrorMessage();
        }
    });
    marginRight.appendTo('#marginRight_gs1databarstackedomnidirectional');

    let marginTop: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.top = args.value;
            clearErrorMessage();
        }
    });
    marginTop.appendTo('#marginTop_gs1databarstackedomnidirectional');

    let marginBottom: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.bottom = args.value;
            clearErrorMessage();
        }
    });
    marginBottom.appendTo('#marginBottom_gs1databarstackedomnidirectional');

    let downloadButton: Button = new Button({
        clicked: () => {
            barcode.exportImage('GS1DataBarStackedOmnidirectional', 'PNG');
        }
    });
    downloadButton.appendTo('#downloadButton_gs1databarstackedomnidirectional');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) {
            errorElement.style.display = 'none';
            errorElement.textContent = '';
        }
    }
};
