import { loadCultureFiles } from '../common/culture-loader';
import { Gantt, SCurve } from '@syncfusion/ej2-gantt';
import { sCurveData } from './data-source';

Gantt.Inject(SCurve);
(window as any).default = (): void => {
    loadCultureFiles();
    const ganttChart: Gantt = new Gantt({
        dataSource: sCurveData,
        height: '650px',
        rowHeight: 46,
        taskbarHeight: 25,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            child: 'subtasks'
        },
        sCurveSettings: {
            visible: true,
            dataSet: [
                { field: 'Progress' },
                { field: 'Duration' }
            ]
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 2
        },
        projectStartDate: new Date("10/04/2026"),
        projectEndDate: new Date("01/09/2027")
    });
    ganttChart.appendTo('#SCurve');
};
