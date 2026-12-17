import { Grid, Sort, Filter, Group, Reorder, Edit, Aggregate, Toolbar, ColumnChooser, SideBar } from '@syncfusion/ej2-grids';
import { loadCultureFiles } from '../common/culture-loader';
import { salesOrderData, salesOrderRegions, SalesOrder } from './data-source';

Grid.Inject(Sort, Filter, Group, Reorder, Edit, Aggregate, Toolbar, ColumnChooser, SideBar);

/**
 * Sidebar Tool Panel sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const data: SalesOrder[] = salesOrderData.map((order: SalesOrder) => ({ ...order }));
    const summaryTemplate = (): string => {
        const revenue: number = data.reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
        const rows: string = salesOrderRegions.map((region: string) => {
            const total: number = data.filter((order: SalesOrder) => order.Region === region)
                .reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
            return '<li><span>' + region + '</span><b>$' + total.toFixed(2) + '</b></li>';
        }).join('');
        return '<div class="toolpanel-summary">' +
            '<h4>Sales summary</h4>' +
            '<div class="summary-card"><span>Total orders</span><b>' + data.length + '</b></div>' +
            '<div class="summary-card"><span>Total revenue</span><b>$' + revenue.toFixed(2) + '</b></div>' +
            '<h4>Revenue by region</h4><ul>' + rows + '</ul></div>';
    };
    const grid: Grid = new Grid({
        dataSource: data,
        height: 400,
        enableToolPanel: true,
        toolPanelSettings: {
            position: 'Right',
            width: 300,
            toolPanels: [
                'Columns', 'Filters', 'Edit',
                { id: 'summary', type: 'Custom', headerText: 'Summary', tooltip: 'Sales summary', template: summaryTemplate }
            ]
        },
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'CheckBox' },
        allowGrouping: true,
        allowReordering: true,
        showColumnChooser: true,
        columnChooserSettings: { mode: 'Immediate', allowReordering: true },
        editSettings: { allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal' },
        toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'],
        columns: [
            { field: 'OrderID', headerText: 'Order ID', width: 120, isPrimaryKey: true, showInColumnChooser: false, textAlign: 'Right', editType: 'numericedit', validationRules: { required: true } },
            { field: 'CustomerName', headerText: 'Customer', width: 150, validationRules: { required: true } },
            { field: 'Region', headerText: 'Region', width: 150, editType: 'dropdownedit', validationRules: { required: true } },
            { field: 'Category', headerText: 'Category', width: 160, editType: 'dropdownedit', validationRules: { required: true } },
            { field: 'OrderDate', headerText: 'Order Date', width: 150, type: 'date', format: 'yMd', textAlign: 'Right', editType: 'datepickeredit' },
            { field: 'Quantity', headerText: 'Quantity', width: 110, textAlign: 'Right', editType: 'numericedit', validationRules: { required: true, min: 1 } },
            { field: 'Amount', headerText: 'Amount', width: 130, format: 'C2', textAlign: 'Right', editType: 'numericedit', validationRules: { required: true, min: 0 } },
            { field: 'Status', headerText: 'Status', width: 130, editType: 'dropdownedit' },
            { field: 'PaymentMethod', headerText: 'Payment Method', width: 150, editType: 'dropdownedit' }
        ]
    });
    grid.appendTo('#SidebarToolpanelGrid');
};
