import { Button } from '@syncfusion/ej2-buttons';
import { loadCultureFiles } from '../common/culture-loader';
import { Filter, Grid, Selection, Sort, StatusBar } from '@syncfusion/ej2-grids';
import { marketStockData } from './data-source';

Grid.Inject(Filter, Selection, Sort, StatusBar);

/**
 * Custom status bar sample
 */
(window as any).default = (): void => {
    loadCultureFiles();

    function createStatusPanel(label: string, className: string, count: number): HTMLElement {
        let panel: HTMLElement = document.createElement('div');
        panel.className = 'market-summary-panel ' + className;

        let panelLabel: HTMLElement = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = label + ':';

        let panelValue: HTMLElement = document.createElement('span');
        panelValue.className = 'panel-value';
        panelValue.textContent = count + ' Records';

        panel.appendChild(panelLabel);
        panel.appendChild(panelValue);
        return panel;
    }

    function totalRecordsTemplate(context: { totalCount: number }): HTMLElement {
        return createStatusPanel('Total Data Count', 'market-summary', context.totalCount);
    }

    function filteredRecordsTemplate(context: { filteredCount: number }): HTMLElement {
        return createStatusPanel('Filtered Records', 'filtered-records', context.filteredCount);
    }

    function selectedRecordsTemplate(context: { selectedCount: number }): HTMLElement {
        let panel: HTMLElement = document.createElement('div');
        panel.className = 'market-summary-panel selected-records';

        let panelLabel: HTMLElement = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = 'Selected Records:';
        panel.appendChild(panelLabel);

        let buttonElement: HTMLButtonElement = document.createElement('button');
        let selectedRowsButton: Button = new Button({
            content: 'Click Me',
            cssClass: 'selected-rows-button'
        });
        selectedRowsButton.appendTo(buttonElement);
        buttonElement.onclick = () => {
            console.log('Selected Row Count:', context.selectedCount);

            let eventLog: HTMLElement | null = document.getElementById('EventLog');
            let eventMessage: HTMLElement = document.createElement('div');
            eventMessage.className = 'console-message';
            eventMessage.textContent = 'Selected Row Count: ' + context.selectedCount;
            let separator: HTMLElement = document.createElement('hr');
            if (eventLog) {
                eventLog.insertBefore(eventMessage, eventLog.firstChild);
                eventLog.insertBefore(separator, eventMessage.nextSibling);
            }
        };
        panel.appendChild(buttonElement);
        return panel;
    }

    let grid: Grid = new Grid({
        dataSource: marketStockData,
        height: 350,
        allowFiltering: true,
        filterSettings: { type: 'Excel' },
        allowSorting: true,
        allowSelection: true,
        selectionSettings: { mode: 'Row', type: 'Multiple' },
        enableStatusBar: true,
        statusBarSettings: {
            items: [
                {
                    key: 'totalCount',
                    type: 'Custom',
                    position: 'Left',
                    statusPanelParams: { template: totalRecordsTemplate }
                },
                {
                    key: 'filteredCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: filteredRecordsTemplate }
                },
                {
                    key: 'selectedCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: selectedRecordsTemplate }
                }
            ]
        },
        columns: [
            { type: 'checkbox', width: 50 },
            { field: 'StockId', headerText: 'Stock ID', isPrimaryKey: true, width: 100 },
            { field: 'Symbol', headerText: 'Symbol', width: 100 },
            { field: 'CompanyName', headerText: 'Company', width: 180 },
            { field: 'Country', headerText: 'Country', width: 120 },
            { field: 'Price', headerText: 'Price', format: 'C2', textAlign: 'Right', width: 90 },
            { field: 'Volume', headerText: 'Volume', format: 'N0', textAlign: 'Right', width: 100 }
        ]
    });
    grid.appendTo('#Grid');

    let clearButton: Button = new Button();
    clearButton.appendTo('#clear');

    document.getElementById('clear').onclick = () => {
        document.getElementById('EventLog').textContent = '';
    };
};
