import { loadCultureFiles } from '../common/culture-loader';
import { Grid, Selection, Sort, Filter } from '@syncfusion/ej2-grids';
import { ticketdata } from './data-source';

Grid.Inject(Selection, Sort, Filter);
/**
 * Prevent Row Deselection sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const isRowNonDeselectable = (data: Object): boolean => {
        const priority: string | undefined = (<{ Priority?: string }>data).Priority;
        return priority === 'Urgent';
    };
    let initialSelectionApplied: boolean = false;
    const grid: Grid = new Grid({
        dataSource: ticketdata,
        allowSelection: true,
        selectionSettings: { type: 'Multiple' },
        allowFiltering: true,
        filterSettings: { type: 'Excel' },
        allowSorting: true,
        dataBound: () => {
            if (!initialSelectionApplied) {
                const initialSelectedRows: number[] = [];
                ticketdata.forEach((data: Object, index: number) => {
                    if (isRowNonDeselectable(data)) {
                        initialSelectedRows.push(index);
                    }
                });
                grid.selectRows(initialSelectedRows);
                initialSelectionApplied = true;
            }
        },
        columns: [
            { type: 'checkbox', width: 30 },
            { field: 'TicketID', headerText: 'Ticket ID', textAlign: 'Right', width: 120, isPrimaryKey: true },
            { field: 'Title', headerText: 'Title', width: 270 },
            { field: 'Priority', headerText: 'Priority', width: 100 },
            { field: 'Assignee', headerText: 'Assignee', width: 120 },
            { field: 'Category', headerText: 'Category', width: 110 },
            { field: 'Status', headerText: 'Status', width: 120 },
            { field: 'TypeofRequest', headerText: 'Type of Request', width: 180 }
        ],
        isRowNonDeselectable: isRowNonDeselectable,
        height: 350
    });
    grid.appendTo('#PreventDeselection');
};