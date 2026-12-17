import { loadCultureFiles } from '../common/culture-loader';
import { Gantt, Aggregate, Toolbar, PdfExport, Sort, Filter } from '@syncfusion/ej2-gantt';
import { defaultAggregateData } from './data-source';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

Gantt.Inject(Aggregate, Toolbar, PdfExport, Sort, Filter);

(window as any).default = (): void => {
    loadCultureFiles();
    const ganttChart: Gantt = new Gantt({
        dataSource: defaultAggregateData,
        height: '640px',
        aggregates: [{
            showChildSummary: true,
            columns: [{
                type: 'Max',
                field: 'Cost',
                columnName: 'Cost',
                format: 'C0',
                footerTemplate: 'Maximum Cost: ${Max}'
            }]
        }],
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor'
        },
        allowPdfExport: true,
        toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
        toolbarClick: (args?: ClickEventArgs) => {
            if (args.item.id === 'AggregateColumn_pdfexport') {
                ganttChart.pdfExport();
            }
        },
        allowFiltering: true,
        allowSorting: true,
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width:240 },
            { field: 'Cost', type: 'number', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 3
        },
        labelSettings: {
            taskLabel: 'Progress',
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('12/30/2025'),
        projectEndDate: new Date('05/30/2026')
    });
    ganttChart.appendTo('#AggregateColumn');
};
