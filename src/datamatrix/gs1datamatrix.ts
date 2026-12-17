import { loadCultureFiles } from '../common/culture-loader';
import { DataMatrixGenerator, DataMatrixEncoding, DataMatrixSize, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { TextBox, NumericTextBox } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: DataMatrixGenerator;

(window as any).default = (): void => {
    loadCultureFiles();
    barcode = new DataMatrixGenerator({
        width: '300px', height: '250px', mode: 'SVG',
        value: '(01)09506000134369(17)280131(10)LOT001',
        displayText: { visibility: true, text: 'Healthcare Traceability' },
        backgroundColor: '#ffffff', foreColor: '#000000',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        enableGS1: true,
        encoding: 'Auto', size: DataMatrixSize.Auto,
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) { errorElement.textContent = args.message; errorElement.style.display = 'block'; }
        }
    });
    barcode.appendTo('#barcode_gs1datamatrix');

    new TextBox({
        value: '(01)09506000134369(17)280131(10)LOT001',
        change: (args: any) => { barcode.value = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#barcodeValue_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.width = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#width_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.height = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#height_gs1datamatrix');

    new TextBox({
        value: 'Healthcare Traceability',
        change: (args: any) => { barcode.displayText.text = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#displayText_gs1datamatrix');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.displayText.visibility = args.checked; clearErrorMessage(); }
    }).appendTo('#textVisibility_gs1datamatrix');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.mode = args.checked ? 'SVG' : 'Canvas'; clearErrorMessage(); }
    }).appendTo('#svgMode_gs1datamatrix');

    new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => { barcode.backgroundColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#bgColor_gs1datamatrix');

    new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => { barcode.foreColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#foreColor_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.left = args.value; clearErrorMessage(); }
    }).appendTo('#marginLeft_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.right = args.value; clearErrorMessage(); }
    }).appendTo('#marginRight_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.top = args.value; clearErrorMessage(); }
    }).appendTo('#marginTop_gs1datamatrix');

    new NumericTextBox({
        format: '###', value: 10, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.bottom = args.value; clearErrorMessage(); }
    }).appendTo('#marginBottom_gs1datamatrix');

    let sizeData: { value: string, text: string }[] = [
        { value: 'Auto', text: 'Auto' },
        { value: 'Size10x10', text: '10 x 10' },
        { value: 'Size12x12', text: '12 x 12' },
        { value: 'Size14x14', text: '14 x 14' },
        { value: 'Size16x16', text: '16 x 16' },
        { value: 'Size18x18', text: '18 x 18' },
        { value: 'Size20x20', text: '20 x 20' },
        { value: 'Size22x22', text: '22 x 22' },
        { value: 'Size24x24', text: '24 x 24' },
        { value: 'Size26x26', text: '26 x 26' },
        { value: 'Size32x32', text: '32 x 32' },
        { value: 'Size36x36', text: '36 x 36' },
        { value: 'Size40x40', text: '40 x 40' },
        { value: 'Size44x44', text: '44 x 44' },
        { value: 'Size48x48', text: '48 x 48' },
        { value: 'Size52x52', text: '52 x 52' },
        { value: 'Size64x64', text: '64 x 64' },
        { value: 'Size72x72', text: '72 x 72' },
        { value: 'Size80x80', text: '80 x 80' },
        { value: 'Size88x88', text: '88 x 88' },
        { value: 'Size96x96', text: '96 x 96' },
        { value: 'Size104x104', text: '104 x 104' },
        { value: 'Size120x120', text: '120 x 120' },
        { value: 'Size132x132', text: '132 x 132' },
        { value: 'Size144x144', text: '144 x 144' },
        { value: 'Size8x18', text: '8 x 18' },
        { value: 'Size8x32', text: '8 x 32' },
        { value: 'Size12x26', text: '12 x 26' },
        { value: 'Size12x36', text: '12 x 36' },
        { value: 'Size16x36', text: '16 x 36' },
        { value: 'Size16x48', text: '16 x 48' }
    ];
    let size: DropDownList = new DropDownList({
        dataSource: sizeData,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => {
            barcode.size = DataMatrixSize[args.value as keyof typeof DataMatrixSize] as DataMatrixSize;
            clearErrorMessage();
        }
    });
    size.appendTo('#size_gs1datamatrix');

    let encodingData: { value: DataMatrixEncoding, text: string }[] = [
        { value: 'Auto', text: 'Auto' },
        { value: 'ASCII', text: 'ASCII' },
        { value: 'ASCIINumeric', text: 'ASCII Numeric' }
    ];
    let encoding: DropDownList = new DropDownList({
        dataSource: encodingData,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => { barcode.encoding = args.value as DataMatrixEncoding; clearErrorMessage(); }
    });
    encoding.appendTo('#encoding_gs1datamatrix');

    new Button({
        clicked: () => { barcode.exportImage('GS1DataMatrix', 'PNG'); }
    }).appendTo('#downloadButton_gs1datamatrix');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) { errorElement.style.display = 'none'; errorElement.textContent = ''; }
    }
};
