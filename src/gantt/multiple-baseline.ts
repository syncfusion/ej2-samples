import { loadCultureFiles } from '../common/culture-loader';
import { Gantt, Selection } from '@syncfusion/ej2-gantt';
import { multipleBaselineData } from './data-source';
import { ChangeEventArgs, Switch } from '@syncfusion/ej2-buttons';
import { DropDownButton, MenuEventArgs } from '@syncfusion/ej2-splitbuttons';
import { MultiSelect, CheckBoxSelection, MultiSelectChangeEventArgs } from '@syncfusion/ej2-dropdowns';

Gantt.Inject(Selection);
MultiSelect.Inject(CheckBoxSelection);

(window as any).default = (): void => {
    loadCultureFiles();

    let ganttChart: Gantt;

    ganttChart = new Gantt({
        dataSource: multipleBaselineData,
        renderBaseline: true,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            baselineStartDate1: 'BaselineStartDate1',
            baselineEndDate1: 'BaselineEndDate1',
            baselineDuration1: 'BaselineDuration1',
            baselineStartDate2: 'BaselineStartDate2',
            baselineEndDate2: 'BaselineEndDate2',
            baselineDuration2: 'BaselineDuration2',
            baselineStartDate3: 'BaselineStartDate3',
            baselineEndDate3: 'BaselineEndDate3',
            baselineDuration3: 'BaselineDuration3',
            child: 'subtasks'
        },
        columns: [
            { field: 'TaskID', visible: false, width: 80 },
            { field: 'TaskName', headerText: 'Task Name', width: 250 },
            {
                headerText: 'Baseline 1',
                width: 400,
                textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate1', headerText: 'Baseline1 Start Date', width: 170 },
                    { field: 'BaselineEndDate1', headerText: 'Baseline1 End Date', width: 170 }
                ]
            },
            {
                headerText: 'Baseline 2',
                width: 400,
                textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate2', headerText: 'Baseline2 Start Date', width: 180 },
                    { field: 'BaselineEndDate2', headerText: 'Baseline2 End Date', width: 180 }
                ]
            },
            {
                headerText: 'Baseline 3',
                width: 400,
                textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate3', headerText: 'Baseline3 Start Date', width: 180 },
                    { field: 'BaselineEndDate3', headerText: 'Baseline3 End Date', width: 180 }
                ]
            },
            { field: 'Progress', headerText: 'Progress', width: 110 }
        ],
        treeColumnIndex: 1,
        splitterSettings: { columnIndex: 3 },
        allowSelection: true,
        allowResizing: true,
        includeWeekend: true,
        rowHeight: 46,
        taskbarHeight: 24,
        height: '550px',
        projectStartDate: new Date('2026-03-01'),
        projectEndDate: new Date('2026-04-15')
    });
    ganttChart.appendTo('#MultipleBaseline');

    const setBaselineButton: DropDownButton = new DropDownButton({
        content: 'Set Baseline',
        items: [
            { text: 'Set baseline 1', id: 'set-baseline-1' },
            { text: 'Set baseline 2', id: 'set-baseline-2' },
            { text: 'Set baseline 3', id: 'set-baseline-3' }
        ],
        select: (args: MenuEventArgs): void => {
            setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
        }
    });
    setBaselineButton.appendTo('#setBaselineButton');

    const baselineFields: string[] = ['1', '2', '3'];
    const showBaselineButton: MultiSelect = new MultiSelect({
        dataSource: [
            { text: 'Show baseline 1', value: '1' },
            { text: 'Show baseline 2', value: '2' },
            { text: 'Show baseline 3', value: '3' }
        ],
        fields: { text: 'text', value: 'value' },
        value: baselineFields,
        mode: 'CheckBox',
        showDropDownIcon: true,
        showClearButton: false,
        placeholder: 'Show Baseline',
        width: '185px',
        change: (args: MultiSelectChangeEventArgs): void => {
            for (let index: number = 0; index < baselineFields.length; index++) {
                ganttChart.showBaseline('baseline' + baselineFields[index],
                    (args.value as string[]).indexOf(baselineFields[index]) !== -1);
            }
        }
    });
    showBaselineButton.appendTo('#showBaselineButton');

    const renderSwitch: Switch = new Switch({
        checked: true,
        change: (args: ChangeEventArgs): void => {
            const visibleBaselines: string[] = args.checked ? baselineFields : [];
            showBaselineButton.value = visibleBaselines;
            for (let index: number = 0; index < baselineFields.length; index++) {
                ganttChart.showBaseline('baseline' + baselineFields[index], args.checked);
            }
        }
    });
    renderSwitch.appendTo('#renderBaselineSwitch');

    function setBaseline(index: number): void {
        ganttChart.setBaseline(index);
    }
};
