import { Grid, Toolbar, Find, Sort } from '@syncfusion/ej2-grids';
import { projectData } from './data-source';
import { loadCultureFiles } from '../common/culture-loader';

Grid.Inject(Toolbar, Find, Sort);

/**
 * Find and highlight Grid sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let grid: Grid = new Grid(
        {
            dataSource: projectData,
            toolbar: ['Find'],
            allowSorting: true,
            findSettings: { key: 'Design', caseSensitive: false },
            height: 400,
            columns: [
                { field: 'projectId', headerText: 'Project ID', width: 130, textAlign: 'Right' },
                { field: 'project', headerText: 'Project', width: 180 },
                { field: 'team', headerText: 'Team', width: 180 },
                { field: 'stage', headerText: 'Stage', width: 140 },
                { field: 'latestUpdate', headerText: 'Latest Update', width: 240 },
                { field: 'owner', headerText: 'Owner', width: 150 }
            ]
        });
    grid.appendTo('#Grid');
};