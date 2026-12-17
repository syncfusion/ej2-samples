import { loadCultureFiles } from '../common/culture-loader';
import { Grid, Toolbar, Edit, Page, Sort, Filter } from '@syncfusion/ej2-grids';
import { shipmentDetails } from './data-source';

/**
 * Undo Redo Editing sample
 */
Grid.Inject(Edit, Toolbar, Page, Sort, Filter);

(window as any).default = (): void => {
    loadCultureFiles();
    let grid: Grid = new Grid(
        {
            dataSource: shipmentDetails,
            editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell', enableUndoRedo: true },
            allowPaging: true,
            toolbar: ['Add', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'],
            allowSorting: true,
            allowFiltering: true,
            filterSettings: { type: 'CheckBox' },
            columns: [
                { field: 'ShipmentID', headerText: 'Shipment ID', width: 130, isPrimaryKey: true, validationRules: { required: true } },
                { field: 'ItemDescription', headerText: 'Item', width: 150 },
                { field: 'Quantity', headerText: 'Quantity', width: 110, editType: 'numericedit', textAlign: 'Right', validationRules: { required: true, min: 1 } },
                { field: 'Date', headerText: 'Shipped Date', width: 130, type: 'date', editType: 'datepickeredit', format: 'yMd', textAlign: 'Right' },
                { field: 'Status', headerText: 'Status', width: 120 },
                { field: 'WarehouseLocation', headerText: 'Location', width: 140 }
            ]
        });
    grid.appendTo('#UndoRedoEdit');
};