import { loadCultureFiles } from '../common/culture-loader';
import { Gantt, InactiveTask, Edit } from '@syncfusion/ej2-gantt';
import { inActiveTaskData } from './data-source';

Gantt.Inject(InactiveTask, Edit);

(window as any).default = (): void => {
    loadCultureFiles();
    const ganttChart: Gantt = new Gantt({
        dataSource: inActiveTaskData,
        height: '650px',
        rowHeight: 46,
        taskbarHeight: 25,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentId',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            inactiveState: 'inActive',
        },
        editSettings: {
            allowEditing: true,
            allowAdding: true,
        },
        columns: [
            { field: 'TaskID', visible: false, width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'inActive', headerText: 'Inactive Tasks', width: 110 },
            { field: 'StartDate' },
            { field: 'EndDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' },
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 2
        },
        labelSettings: {
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('03/30/2025'),
        projectEndDate: new Date('05/04/2025')
    });
    ganttChart.appendTo('#InactiveTask');
};
