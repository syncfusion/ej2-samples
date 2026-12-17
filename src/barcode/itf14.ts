import { loadCultureFiles } from '../common/culture-loader';
/**
 * ITF-14 Barcode Sample
 */

import { BarcodeGenerator, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { TextBox, NumericTextBox } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: BarcodeGenerator;

(window as any).default = (): void => {
    loadCultureFiles();

    barcode = new BarcodeGenerator({
        width: '300px',
        height: '250px',
        type: 'ITF14',
        value: '12345678901231',
        displayText: { visibility: true, text: 'Carton Identification' },
        backgroundColor: '#ffffff',
        foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        bearerBar: 'Frame',
        bearerBarWidth: 5,
        mode: 'SVG',
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) {
                errorElement.textContent = args.message;
                errorElement.style.display = 'block';
            }
        }
    });
    barcode.appendTo('#barcode_itf14');

    let barcodeValue: TextBox = new TextBox({
        value: '12345678901231',
        change: (args: any) => {
            barcode.value = args.value.toString();
            clearErrorMessage();
        }
    });
    barcodeValue.appendTo('#barcodeValue_itf14');

    let barcodeWidth: NumericTextBox = new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => {
            if (args.value > 0) {
                barcode.width = args.value + 'px';
                clearErrorMessage();
            }
        }
    });
    barcodeWidth.appendTo('#width_itf14');

    let barcodeHeight: NumericTextBox = new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => {
            if (args.value > 0) {
                barcode.height = args.value + 'px';
                clearErrorMessage();
            }
        }
    });
    barcodeHeight.appendTo('#height_itf14');

    let displayText: TextBox = new TextBox({
        value: 'Carton Identification',
        change: (args: any) => {
            barcode.displayText.text = args.value.toString();
            clearErrorMessage();
        }
    });
    displayText.appendTo('#displayText_itf14');

    let textVisibility: CheckBox = new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.displayText.visibility = args.checked;
            clearErrorMessage();
        }
    });
    textVisibility.appendTo('#textVisibility_itf14');

    let svgMode: CheckBox = new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => {
            barcode.mode = args.checked ? 'SVG' : 'Canvas';
            clearErrorMessage();
        }
    });
    svgMode.appendTo('#svgMode_itf14');

    let bgColor: ColorPicker = new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => {
            barcode.backgroundColor = args.currentValue.hex;
            clearErrorMessage();
        }
    });
    bgColor.appendTo('#bgColor_itf14');

    let foreColor: ColorPicker = new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => {
            barcode.foreColor = args.currentValue.hex;
            clearErrorMessage();
        }
    });
    foreColor.appendTo('#foreColor_itf14');

    let marginLeft: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.left = args.value;
            clearErrorMessage();
        }
    });
    marginLeft.appendTo('#marginLeft_itf14');

    let marginRight: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.right = args.value;
            clearErrorMessage();
        }
    });
    marginRight.appendTo('#marginRight_itf14');

    let marginTop: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.top = args.value;
            clearErrorMessage();
        }
    });
    marginTop.appendTo('#marginTop_itf14');

    let marginBottom: NumericTextBox = new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => {
            barcode.margin.bottom = args.value;
            clearErrorMessage();
        }
    });
    marginBottom.appendTo('#marginBottom_itf14');

    let bearerBarOptions = [
        { value: 'None', text: 'None' },
        { value: 'Horizontal', text: 'Horizontal' },
        { value: 'Frame', text: 'Frame' }
    ];
    let bearerBar: DropDownList = new DropDownList({
        dataSource: bearerBarOptions,
        fields: { value: 'value', text: 'text' },
        value: 'Frame',
        change: (args: ChangeEventArgs) => {
            barcode.bearerBar = (args.itemData as any).value;
            clearErrorMessage();
        }
    });
    bearerBar.appendTo('#bearerBar_itf14');

    let bearerBarWidth: NumericTextBox = new NumericTextBox({
        format: '###', value: 5, step: 1, min: 1, max: 10,
        change: (args: NumericChangeEventArgs) => {
            barcode.bearerBarWidth = args.value;
            clearErrorMessage();
        }
    });
    bearerBarWidth.appendTo('#bearerBarWidth_itf14');

    let downloadButton: Button = new Button({
        clicked: () => {
            barcode.exportImage('ITF14', 'PNG');
        }
    });
    downloadButton.appendTo('#downloadButton_itf14');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) {
            errorElement.style.display = 'none';
            errorElement.textContent = '';
        }
    }
};
