import { loadCultureFiles } from '../common/culture-loader';
import { DotCodeGenerator, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { TextBox, NumericTextBox } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: DotCodeGenerator;

(window as any).default = (): void => {
    loadCultureFiles();
    barcode = new DotCodeGenerator({
        width: '300px', height: '250px', mode: 'SVG',
        value: '(01)12345678901231(10)BATCH123(17)251231',
        displayText: { visibility: true, text: 'Pharmaceutical Labeling' },
        backgroundColor: '#ffffff', foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        columns: 0,
        enableGS1: true,
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) { errorElement.textContent = args.message; errorElement.style.display = 'block'; }
        }
    });
    barcode.appendTo('#barcode_gs1dotcode');

    new TextBox({
        value: '(01)12345678901231(10)BATCH123(17)251231',
        change: (args: any) => { barcode.value = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#barcodeValue_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.width = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#width_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.height = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#height_gs1dotcode');

    new TextBox({
        value: 'Pharmaceutical Labeling',
        change: (args: any) => { barcode.displayText.text = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#displayText_gs1dotcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.displayText.visibility = args.checked; clearErrorMessage(); }
    }).appendTo('#textVisibility_gs1dotcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.mode = args.checked ? 'SVG' : 'Canvas'; clearErrorMessage(); }
    }).appendTo('#svgMode_gs1dotcode');

    new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => { barcode.backgroundColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#bgColor_gs1dotcode');

    new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => { barcode.foreColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#foreColor_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.left = args.value; clearErrorMessage(); }
    }).appendTo('#marginLeft_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.right = args.value; clearErrorMessage(); }
    }).appendTo('#marginRight_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.top = args.value; clearErrorMessage(); }
    }).appendTo('#marginTop_gs1dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.bottom = args.value; clearErrorMessage(); }
    }).appendTo('#marginBottom_gs1dotcode');

    let columnData = [
        { value: 'Auto', text: 'Auto' },
        { value: '5', text: '5' },
        { value: '8', text: '8' },
        { value: '10', text: '10' },
        { value: '12', text: '12' },
        { value: '16', text: '16' },
        { value: '20', text: '20' },
        { value: '24', text: '24' },
        { value: '32', text: '32' },
        { value: '40', text: '40' }
    ];
    let columns: DropDownList = new DropDownList({
        dataSource: columnData,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => {
            barcode.columns = args.value === 'Auto' ? 0 : Number(args.value);
            clearErrorMessage();
        }
    });
    columns.appendTo('#columns_gs1dotcode');

    new Button({
        clicked: () => { barcode.exportImage('GS1DotCode', 'PNG'); }
    }).appendTo('#downloadButton_gs1dotcode');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) { errorElement.style.display = 'none'; errorElement.textContent = ''; }
    }
};
