import { loadCultureFiles } from '../common/culture-loader';
import { DatePicker } from '@syncfusion/ej2-calendars';
import { NumericTextBox, ChangeEventArgs } from '@syncfusion/ej2-inputs';
/**
 * DatePicker search navigation sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const datepicker: DatePicker = new DatePicker({
        placeholder: 'Type a date to navigate',
        format: 'M/d/yyyy',
        enableSearchNavigation: true,
        searchNavigationDelay: 200
    });
    datepicker.appendTo('#datepicker');

    const delay: NumericTextBox = new NumericTextBox({
        value: 200,
        min: 0,
        step: 100,
        format: '###.## ms',
        change: (args: ChangeEventArgs) => {
            datepicker.searchNavigationDelay = args.value;
        }
    });
    delay.appendTo('#searchDelay');
};
