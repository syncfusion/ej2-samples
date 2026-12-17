import { loadCultureFiles } from '../common/culture-loader';
import { Grid, Highlight, Edit, Page, Toolbar, EditEventArgs } from '@syncfusion/ej2-grids';
import { Button } from '@syncfusion/ej2-buttons';
import { sensorData, SensorData } from './data-source';

Grid.Inject(Highlight, Edit, Page, Toolbar);

type SensorNumericField = 'Temperature' | 'Pressure' | 'Humidity' | 'Voltage' | 'Current' | 'SignalStrength';

interface CellHighlightTarget {
    rowIndex: number;
    field: SensorNumericField;
}

/**
 * Flash cell sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let isEditing: boolean = false;
    const grid: Grid = new Grid({
        dataSource: sensorData,
        enableHighlightOnDataChange: true,
        highlightSettings: {
            flashDuration: 300,
            fadeDuration: 800
        },
        clipMode: 'EllipsisWithTooltip',
        editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' },
        toolbar: ['Add', 'Delete', 'Update', 'Cancel'],
        actionBegin: (args: EditEventArgs): void => {
            if (args.requestType === 'beginEdit' || args.requestType === 'add') {
                isEditing = true;
                setFlashButtonsDisabled();
            }
        },
        actionComplete: (args: EditEventArgs): void => {
            if (args.requestType === 'save' || args.requestType === 'cancel') {
                isEditing = false;
                setFlashButtonsDisabled();
            }
        },
        allowPaging: true,
        pageSettings: { pageSize: 20, pageCount: 7 },
        height: 400,
        columns: [
                { field: 'SensorID', headerText: 'Sensor ID', width: 100, textAlign: 'Right', isPrimaryKey: true, enableHighlightOnDataChange: false, validationRules: { required: true } },
                { field: 'Location', headerText: 'Location', width: 130, clipMode: 'EllipsisWithTooltip' },
                { field: 'Temperature', headerText: 'Temperature (°C)', width: 140, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
                { field: 'Pressure', headerText: 'Pressure', width: 100, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
                { field: 'Humidity', headerText: 'Humidity (%)', width: 100, textAlign: 'Right', format: 'N0', clipMode: 'EllipsisWithTooltip' },
                { field: 'Voltage', headerText: 'Voltage (V)', width: 90, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
                { field: 'Current', headerText: 'Current (A)', width: 90, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
                { field: 'SignalStrength', headerText: 'Signal Strength', width: 120, textAlign: 'Right', format: 'N0', clipMode: 'EllipsisWithTooltip' }
            ]
    });
    grid.appendTo('#HighlightCell');

    const flashSingleCellButton: Button = new Button({ cssClass: 'e-primary' }, '#flashSingleCell');
    const flashMultipleRowsButton: Button = new Button({ cssClass: 'e-primary' }, '#flashMultipleRows');
    const flashMultipleColumnsButton: Button = new Button({ cssClass: 'e-primary' }, '#flashMultipleColumns');
    const flashRandomCellsButton: Button = new Button({ cssClass: 'e-primary' }, '#flashRandomCells');

    function setFlashButtonsDisabled(): void {
        flashSingleCellButton.disabled = isEditing;
        flashMultipleRowsButton.disabled = isEditing;
        flashMultipleColumnsButton.disabled = isEditing;
        flashRandomCellsButton.disabled = isEditing;
    }

    flashSingleCellButton.element.onclick = (): void => {
        grid.flashCells({
            rowNodes: [1],
            columns: ['Pressure'],
            highlightSettings: {
                flashDuration: 400,
                fadeDuration: 900
            }
        });
    };

    flashMultipleRowsButton.element.onclick = (): void => {
        grid.flashCells({
            rowNodes: [1, 4],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    };

    flashMultipleColumnsButton.element.onclick = (): void => {
        grid.flashCells({
            columns: ['Voltage', 'Current'],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    };

    let randomSeed: number = 2026;

    function getRandomIndex(length: number): number {
        randomSeed = (randomSeed * 48271) % 2147483647;
        return randomSeed % length;
    }

    function updateRandomCells(): void {
        const numericFields: SensorNumericField[] = [
            'Temperature',
            'Pressure',
            'Humidity',
            'Voltage',
            'Current',
            'SignalStrength'
        ];
        const currentRows: SensorData[] = grid.currentViewData as SensorData[];

        if (!currentRows.length) {
            return;
        }

        const cells: CellHighlightTarget[] = [];

        for (let rowIndex: number = 0; rowIndex < currentRows.length; rowIndex++) {
            for (let fieldIndex: number = 0; fieldIndex < numericFields.length; fieldIndex++) {
                cells.push({
                    rowIndex,
                    field: numericFields[fieldIndex]
                });
            }
        }

        for (let index: number = cells.length - 1; index > 0; index--) {
            const swapIndex: number = getRandomIndex(index + 1);
            const temp: CellHighlightTarget = cells[index];
            cells[index] = cells[swapIndex];
            cells[swapIndex] = temp;
        }

        cells.slice(0, 8).forEach((cell: CellHighlightTarget) => {
            const record: SensorData = currentRows[cell.rowIndex];
            const currentValue: number = record[cell.field];
            const direction: number = getRandomIndex(2) === 0 ? -1 : 1;
            let updatedValue: number;

            if (cell.field === 'Humidity') {
                updatedValue = Math.max(0, Math.min(100, currentValue + (3 * direction)));
            } else if (cell.field === 'SignalStrength') {
                updatedValue = currentValue + (5 * direction);
            } else {
                const delta: number = parseFloat((((getRandomIndex(150) + 1) / 100) * direction).toFixed(2));
                updatedValue = parseFloat((currentValue + delta).toFixed(2));
            }

            grid.setCellValue(record.SensorID, cell.field, updatedValue);
        });
    }

    flashRandomCellsButton.element.onclick = (): void => {
        updateRandomCells();
    };
};
