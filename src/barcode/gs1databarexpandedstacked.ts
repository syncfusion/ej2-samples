import { loadCultureFiles } from '../common/culture-loader';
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
        width: '300px', height: '250px', type: 'GS1DataBarExpandedStacked',
        value: '(01)12345678901231(10)BATCH123', mode: 'SVG',
        displayText: { visibility: true, text: 'Compact Traceability Data' },
        backgroundColor: '#ffffff', foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        segmentsPerRow: 4,
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) { errorElement.textContent = args.message; errorElement.style.display = 'block'; }
        }
    });
    barcode.appendTo('#barcode_gs1databarexpandedstacked');

    new TextBox({
        value: '(01)12345678901231(10)BATCH123',
        change: (args: any) => { barcode.value = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#barcodeValue_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => { if (args.value && args.value > 0) { barcode.width = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#width_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => { if (args.value && args.value > 0) { barcode.height = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#height_gs1databarexpandedstacked');

    new TextBox({
        value: 'Compact Traceability Data',
        change: (args: any) => { barcode.displayText.text = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#displayText_gs1databarexpandedstacked');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.displayText.visibility = args.checked; clearErrorMessage(); }
    }).appendTo('#textVisibility_gs1databarexpandedstacked');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.mode = args.checked ? 'SVG' : 'Canvas'; clearErrorMessage(); }
    }).appendTo('#svgMode_gs1databarexpandedstacked');

    new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => { barcode.backgroundColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#bgColor_gs1databarexpandedstacked');

    new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => { barcode.foreColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#foreColor_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.left = args.value; clearErrorMessage(); }
    }).appendTo('#marginLeft_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.right = args.value; clearErrorMessage(); }
    }).appendTo('#marginRight_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.top = args.value; clearErrorMessage(); }
    }).appendTo('#marginTop_gs1databarexpandedstacked');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.bottom = args.value; clearErrorMessage(); }
    }).appendTo('#marginBottom_gs1databarexpandedstacked');

    let segmentsPerRowData = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
    let segmentsPerRow: DropDownList = new DropDownList({
        dataSource: segmentsPerRowData,
        value: 4,
        change: (args: ChangeEventArgs) => {
            let value = Number(args.value);
            if (Number.isFinite(value)) { barcode.segmentsPerRow = value; clearErrorMessage(); }
        }
    });
    segmentsPerRow.appendTo('#segmentsPerRow_gs1databarexpandedstacked');

    let downloadButton: Button = new Button({
        clicked: () => { barcode.exportImage('GS1DataBarExpandedStacked', 'PNG'); }
    });
    downloadButton.appendTo('#downloadButton_gs1databarexpandedstacked');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) { errorElement.style.display = 'none'; errorElement.textContent = ''; }
    }
};
