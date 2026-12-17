import { Grid, Page, Selection, Toolbar, Sort, Filter } from '@syncfusion/ej2-grids';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { categoryData } from './data-source';
import { loadCultureFiles } from '../common/culture-loader';

Grid.Inject(Page, Selection, Toolbar, Sort, Filter);

/**
 * Search Grid sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let searchModes: { [key: string]: Object }[] = [
        { id: 'Default', type: 'Default' },
        { id: 'Immediate', type: 'Immediate' }
    ];
    let grid: Grid = new Grid(
        {
            dataSource: categoryData,
            allowPaging: true,
            allowSorting: true,
            allowFiltering: true,
            filterSettings: { type: 'Excel' },
            toolbar: ['Search'],
            columns: [
                { field: 'CategoryName', headerText: 'Category Name', width: 160 },
                { field: 'ProductName', headerText: 'Product Name', width: 170 },
                { field: 'QuantityPerUnit', headerText: 'Quantity Per Unit', width: 170, textAlign: 'Right' },
                { field: 'UnitsInStock', headerText: 'Units In Stock', width: 170, textAlign: 'Right' },
                {
                    field: 'Discontinued', headerText: 'Discontinued', width: 150,
                    textAlign: 'Center', displayAsCheckBox: true, type: 'boolean'
                }
            ],
            pageSettings: { pageCount: 5 }
        });
    grid.appendTo('#Grid');

    let searchMode: DropDownList = new DropDownList({
        dataSource: searchModes,
        fields: { text: 'type', value: 'id' },
        value: 'Default',
        change: (e: ChangeEventArgs) => {
            if (e.value === 'Immediate') {
                grid.searchSettings = {
                    ...grid.searchSettings,
                    mode: 'Immediate',
                    immediateModeDelay: 1500
                };
            } else {
                grid.searchSettings = {
                    ...grid.searchSettings,
                    mode: 'Default'
                };
            }
        }
    });
    searchMode.appendTo('#searchMode');
};
