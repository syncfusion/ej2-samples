import { Grid, Selection, Sort, Filter, Group, Page } from '@syncfusion/ej2-grids';
import { loadCultureFiles } from '../common/culture-loader';
import { bankingPortfolioData } from './data-source';

Grid.Inject(Selection, Sort, Filter, Group, Page);

/**
 * Expand group by level Grid sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let grid: Grid = new Grid(
        {
            dataSource: bankingPortfolioData,
            height: 400,
            allowSorting: true,
            allowFiltering: true,
            filterSettings: { type: 'CheckBox' },
            allowPaging: true,
            pageSettings: { pageSize: 20 },
            allowGrouping: true,
            groupSettings: { defaultExpanded: 1, columns: ['state', 'portfolioType'] },
            columns: [
                { field: 'accountId', headerText: 'Account ID', width: 150, isPrimaryKey: true },
                { field: 'fullName', headerText: 'Full Name', width: 180 },
                { field: 'state', headerText: 'State', width: 160 },
                { field: 'portfolioType', headerText: 'Portfolio Type', width: 160 },
                { field: 'balanceUsd', headerText: 'Balance (USD)', width: 150, format: 'C2', textAlign: 'Right' },
                { field: 'ytdReturnPct', headerText: 'YTD Return (%)', width: 150, format: 'P2', textAlign: 'Right' },
                { field: 'riskLevel', headerText: 'Risk Level', width: 130 }
            ]
        });
    grid.appendTo('#Grid');
};
