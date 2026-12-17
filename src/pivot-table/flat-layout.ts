import { loadCultureFiles } from '../common/culture-loader';
import { PivotView, IDataSet, Toolbar, PDFExport, ExcelExport, FieldList, FlatLayout, FlatSettingsModel, GridLayout } from '@syncfusion/ej2-pivotview';
import { Browser, enableRipple } from '@syncfusion/ej2-base';
import { ChangeEventArgs, Switch } from '@syncfusion/ej2-buttons';
import { generateFlatData } from './pivot-data/flatData';

enableRipple(false);

/* tslint:disable */

/**
 * PivotView Flat Layout Sample.
 */
PivotView.Inject(FieldList, Toolbar, PDFExport, ExcelExport, FlatLayout);
let pivotObj: PivotView;
let layoutSwitch: Switch;

(window as any).default = (): void => {
    loadCultureFiles();
    const flatData: IDataSet[] = generateFlatData(5000);
    const flatSettings: FlatSettingsModel = {
        allowSorting: true,
        enableVirtualization: true,
        aggregates: [{
            columns: [{ field: 'Amount', type: 'Sum', format: 'C0' }]
        }],
        totalsPosition: 'Bottom'
    };
    pivotObj = new PivotView({
        dataSourceSettings: {
            columns: [{ name: 'Year' }, { name: 'Quarter' }],
            rows: [{ name: 'Category', expandAll: true }, { name: 'Product', expandAll: true }, { name: 'Source' }],
            formatSettings: [{ name: 'Amount', format: 'C0' }],
            dataSource: flatData,
            expandAll: false,
            values: [{ name: 'Units', caption: 'Units Sold' },
            { name: 'Amount', caption: 'Sold Amount' }],
            filters: []
        },
        width: '100%',
        height: 450,
        showFieldList: true,
        showToolbar: true,
        toolbar: ['Layout', 'Export', 'GrandTotal', 'FieldList'],
        allowExcelExport: true,
        allowPdfExport: true,
        gridSettings: {
            columnWidth: Browser.isDevice ? 100 : 120,
            layout: 'Flat'
        },
        flatSettings: flatSettings,
        dataBound: () => {
            if (layoutSwitch && layoutSwitch.checked !== (pivotObj.gridSettings.layout === 'Flat')) {
                layoutSwitch.checked = pivotObj.gridSettings.layout === 'Flat';
            }
        }
    });
    pivotObj.appendTo('#PivotView1');

    layoutSwitch = new Switch({
        checked: true,
        cssClass: 'pivot-layout-switch',
        change: (args: ChangeEventArgs) => {
            const layout: GridLayout = args.checked ? 'Flat' : 'Compact';
            if (pivotObj.gridSettings.layout === layout) { return; }
            pivotObj.gridSettings.layout = layout;
            pivotObj.refresh();
        }
    });
    layoutSwitch.appendTo('#layout-switch');
};
