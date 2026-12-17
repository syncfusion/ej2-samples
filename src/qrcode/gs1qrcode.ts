import { loadCultureFiles } from '../common/culture-loader';
import { QRCodeGenerator, ErrorCorrectionLevel, QRCodeVersion, ValidateEvent } from '@syncfusion/ej2-barcode-generator';
import { TextBox, NumericTextBox } from '@syncfusion/ej2-inputs';
import { ChangeEventArgs as NumericChangeEventArgs } from '@syncfusion/ej2-inputs';
import { Button, CheckBox } from '@syncfusion/ej2-buttons';
import { ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { CheckBoxChangeEventArgs } from '@syncfusion/ej2-grids';

let barcode: QRCodeGenerator;

(window as any).default = (): void => {
    loadCultureFiles();
    barcode = new QRCodeGenerator({
        width: '300px', height: '250px', mode: 'SVG',
        value: '(01)09506000134352(17)271231(10)ABC123',
        displayText: { visibility: true, text: 'Consumer Engagement' },
        backgroundColor: '#ffffff', foreColor: '#000000',
        margin: { left: 0, right: 0, top: 0, bottom: 0 },
        enableGS1: true,
        errorCorrectionLevel: ErrorCorrectionLevel.Medium, version: undefined,
        invalid: (args: ValidateEvent) => {
            let errorElement = document.getElementById('invalid-message') as HTMLElement;
            if (errorElement) { errorElement.textContent = args.message; errorElement.style.display = 'block'; }
        }
    });
    barcode.appendTo('#barcode_gs1qrcode');

    new TextBox({
        value: '(01)09506000134352(17)271231(10)ABC123',
        change: (args: any) => { barcode.value = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#barcodeValue_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 300, step: 2, min: 120, max: 900,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.width = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#width_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 250, step: 2, min: 100, max: 600,
        change: (args: NumericChangeEventArgs) => { if (args.value > 0) { barcode.height = args.value + 'px'; clearErrorMessage(); } }
    }).appendTo('#height_gs1qrcode');

    new TextBox({
        value: 'Consumer Engagement',
        change: (args: any) => { barcode.displayText.text = args.value.toString(); clearErrorMessage(); }
    }).appendTo('#displayText_gs1qrcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.displayText.visibility = args.checked; clearErrorMessage(); }
    }).appendTo('#textVisibility_gs1qrcode');

    new CheckBox({
        checked: true,
        change: (args: CheckBoxChangeEventArgs) => { barcode.mode = args.checked ? 'SVG' : 'Canvas'; clearErrorMessage(); }
    }).appendTo('#svgMode_gs1qrcode');

    new ColorPicker({
        value: '#ffffff',
        change: (args: ColorPickerEventArgs) => { barcode.backgroundColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#bgColor_gs1qrcode');

    new ColorPicker({
        value: '#000000',
        change: (args: ColorPickerEventArgs) => { barcode.foreColor = args.currentValue.hex; clearErrorMessage(); }
    }).appendTo('#foreColor_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 0, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.left = args.value; clearErrorMessage(); }
    }).appendTo('#marginLeft_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 0, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.right = args.value; clearErrorMessage(); }
    }).appendTo('#marginRight_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 0, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.top = args.value; clearErrorMessage(); }
    }).appendTo('#marginTop_gs1qrcode');

    new NumericTextBox({
        format: '###', value: 0, step: 1, min: 0, max: 40,
        change: (args: NumericChangeEventArgs) => { barcode.margin.bottom = args.value; clearErrorMessage(); }
    }).appendTo('#marginBottom_gs1qrcode');

    let errorCorrectionData = [
        { value: 'Low', text: 'Low' },
        { value: 'Medium', text: 'Medium' },
        { value: 'Quartile', text: 'Quartile' },
        { value: 'High', text: 'High' }
    ];
    let errorCorrection: DropDownList = new DropDownList({
        dataSource: errorCorrectionData,
        fields: { value: 'value', text: 'text' },
        value: 'Medium',
        index: 1,
        change: (args: ChangeEventArgs) => { barcode.errorCorrectionLevel = ErrorCorrectionLevel[args.value as keyof typeof ErrorCorrectionLevel] as ErrorCorrectionLevel; clearErrorMessage(); }
    });
    errorCorrection.appendTo('#errorCorrection_gs1qrcode');

    let versionData: { value: string, text: string }[] = [{ value: 'Auto', text: 'Auto' }];
    for (let i = 1; i <= 40; i++) {
        let versionName = 'Version' + ('0' + i).slice(-2);
        versionData.push({ value: versionName, text: i.toString() });
    }
    let version: DropDownList = new DropDownList({
        dataSource: versionData,
        fields: { value: 'value', text: 'text' },
        value: 'Auto',
        change: (args: ChangeEventArgs) => { barcode.version = QRCodeVersion[args.value as keyof typeof QRCodeVersion] as QRCodeVersion; clearErrorMessage(); }
    });
    version.appendTo('#version_gs1qrcode');

    new Button({
        clicked: () => { barcode.exportImage('GS1QRCode', 'PNG'); }
    }).appendTo('#downloadButton_gs1qrcode');

    function clearErrorMessage(): void {
        let errorElement = document.getElementById('invalid-message') as HTMLElement;
        if (errorElement) { errorElement.style.display = 'none'; errorElement.textContent = ''; }
    }
};
