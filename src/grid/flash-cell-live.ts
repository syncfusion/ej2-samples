import { loadCultureFiles } from '../common/culture-loader';
import { Grid, Highlight, Page } from '@syncfusion/ej2-grids';
import { ChangeEventArgs, Switch } from '@syncfusion/ej2-buttons';
import { sensorData, SensorData } from './data-source';

Grid.Inject(Highlight, Page);

type SensorNumericField = 'Temperature' | 'Pressure' | 'Humidity' | 'Voltage' | 'Current' | 'SignalStrength';

interface CellHighlightTarget {
    rowIndex: number;
    field: SensorNumericField;
}

/**
 * Flash cell live updates sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const grid: Grid = new Grid({
        dataSource: sensorData,
        enableHighlightOnDataChange: true,
        highlightSettings: {
            flashDuration: 1000,
            fadeDuration: 1500
        },
        clipMode: 'EllipsisWithTooltip',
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
    grid.appendTo('#FlashCellLive');

    let liveUpdateTimer: number | undefined;
    const liveUpdateSwitch: Switch = new Switch({
        checked: true,
        change: (args: ChangeEventArgs): void => {
            if (args.checked && liveUpdateTimer === undefined) {
                liveUpdateTimer = window.setInterval(updateRandomCells, 70);
            } else if (!args.checked && liveUpdateTimer !== undefined) {
                window.clearInterval(liveUpdateTimer);
                liveUpdateTimer = undefined;
            }
        }
    });
    liveUpdateSwitch.appendTo('#liveUpdateSwitch');
    if (liveUpdateSwitch.checked && liveUpdateTimer === undefined) {
        liveUpdateTimer = window.setInterval(updateRandomCells, 70);
    }

    let randomSeed: number = 2026;

    function getRandomIndex(length: number): number {
        randomSeed = (randomSeed * 48271) % 2147483647;
        return randomSeed % length;
    }

    function updateRandomCells(): void {
        if (grid.isDestroyed) {
            if (liveUpdateTimer !== undefined) {
                window.clearInterval(liveUpdateTimer);
                liveUpdateTimer = undefined;
            }
            return;
        }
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

        cells.slice(0, 1).forEach((cell: CellHighlightTarget) => {
            const record: SensorData = currentRows[cell.rowIndex];
            const currentValue: number = record[cell.field];
            const direction: number = getRandomIndex(2) === 0 ? -1 : 1;
            let updatedValue: number;

            if (cell.field === 'Humidity') {
                updatedValue = Math.max(0, Math.min(100, Math.round(currentValue + (3 * direction))));
            } else if (cell.field === 'SignalStrength') {
                updatedValue = Math.round(currentValue + (5 * direction));
            } else {
                const change: number = getRandomIndex(10) + 1;
                updatedValue = Math.round(currentValue + (change * direction));
            }

            grid.setCellValue(record.SensorID, cell.field, updatedValue);
        });
    }
};
