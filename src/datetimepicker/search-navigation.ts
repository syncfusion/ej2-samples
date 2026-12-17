import { loadCultureFiles } from '../common/culture-loader';
import { DateTimePicker } from '@syncfusion/ej2-calendars';
import { NumericTextBox, ChangeEventArgs } from '@syncfusion/ej2-inputs';
/**
 * DateTimePicker search navigation sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const datetimepicker: DateTimePicker = new DateTimePicker({
        placeholder: 'Type a date to navigate',
        format: 'M/d/yyyy h:mm a',
        enableSearchNavigation: true,
        searchNavigationDelay: 200
    });
    datetimepicker.appendTo('#datetimepicker');

    const delay: NumericTextBox = new NumericTextBox({
        value: 200,
        min: 0,
        step: 100,
        format: '###.## ms',
        change: (args: ChangeEventArgs) => {
            datetimepicker.searchNavigationDelay = args.value;
        }
    });
    delay.appendTo('#searchDelay');
};
