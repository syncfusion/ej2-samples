import { loadCultureFiles } from '../common/culture-loader';
import { splitTasksData } from './data-source';
import { Gantt, Selection, DayMarkers, Toolbar, Edit, ContextMenu } from '@syncfusion/ej2-gantt';
import { Switch } from '@syncfusion/ej2-buttons';

/**
 * Split Tasks Gantt sample
 */

Gantt.Inject(Selection, DayMarkers, Toolbar, Edit, ContextMenu);
(window as any).default = (): void => {
    loadCultureFiles();
    let gantt: Gantt = new Gantt(
        {
            dataSource: splitTasksData,
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                endDate: 'EndDate',
                duration: 'Duration',
                progress: 'Progress',
                dependency: 'Predecessor',
                child: 'subtasks',
                segments: 'Segments'
            },
            editSettings: {
                allowAdding: true,
                allowEditing: true,
                allowDeleting: true,
                allowTaskbarEditing: true,
                showDeleteConfirmDialog: true
            },
            columns: [
                { field: 'TaskID', width: 80 },
                { field: 'TaskName', headerText: 'Job Name', width: 250, clipMode: 'EllipsisWithTooltip' },
                { field: 'StartDate' },
                { field: 'EndDate' },
                { field: 'Duration' },
                { field: 'Progress' },
                { field: 'Predecessor' }
            ],
            toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'],
            enableContextMenu: true,
            allowSelection: true,
            tooltipSettings: {
                showTooltip: true,
                showSegmentTooltip: true
            },
            height: '650px',
            rowHeight: 46,
            taskbarHeight: 25,
            treeColumnIndex: 1,
            highlightWeekends: true,
            splitterSettings: {
                position: "35%"
            },
            labelSettings: {
                leftLabel: 'TaskName',
                taskLabel: '${Progress}%'
            },
            projectStartDate: new Date('01/29/2025'),
            projectEndDate: new Date('04/20/2025')
        });
    gantt.appendTo('#SplitTasks');

    let segmentTooltip: Switch = new Switch({ value: 'segmentTooltip', checked: true, change: segmentTooltipChange });
    segmentTooltip.appendTo('#segmentTooltip');

    function segmentTooltipChange(args: any) {
        gantt.tooltipSettings.showSegmentTooltip = args.checked;
    }
};
