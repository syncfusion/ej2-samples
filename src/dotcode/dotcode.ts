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
        value: 'DOTCODE123',
        displayText: { visibility: true, text: 'Product Identification' },
        backgroundColor: '#ffffff', foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        columns: 0,
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) { errorElement.textContent = args.message; errorElement.style.display = 'block'; }
        }
    });
    barcode.appendTo('#barcode_dotcode');

    new TextBox({
        value: 'DOTCODE123',
        change: (args: any) => { barcode.value = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#barcodeValue_dotcode');

    new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.width = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#width_dotcode');

    new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.height = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#height_dotcode');

    new TextBox({
        value: 'Product Identification',
        change: (args: any) => { barcode.displayText.text = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#displayText_dotcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.displayText.visibility = args.checked; clearErrorMessage(); }
    }).appendTo('#textVisibility_dotcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.mode = args.checked ? 'SVG' : 'Canvas'; clearErrorMessage(); }
    }).appendTo('#svgMode_dotcode');

    new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => { barcode.backgroundColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#bgColor_dotcode');

    new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => { barcode.foreColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#foreColor_dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.left = args.value; clearErrorMessage(); }
    }).appendTo('#marginLeft_dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.right = args.value; clearErrorMessage(); }
    }).appendTo('#marginRight_dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.top = args.value; clearErrorMessage(); }
    }).appendTo('#marginTop_dotcode');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.bottom = args.value; clearErrorMessage(); }
    }).appendTo('#marginBottom_dotcode');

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
    columns.appendTo('#columns_dotcode');

    new Button({
        clicked: () => { barcode.exportImage('DotCode', 'PNG'); }
    }).appendTo('#downloadButton_dotcode');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) { errorElement.style.display = 'none'; errorElement.textContent = ''; }
    }
};
