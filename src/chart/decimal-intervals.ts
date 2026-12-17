import { loadCultureFiles } from '../common/culture-loader';
import { Chart, ColumnSeries, Category, DataLabel, Legend, Axis, VisibleLabels, ILoadedEventArgs, IAxisLabelRenderEventArgs } from '@syncfusion/ej2-charts';
import { Switch, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { Browser } from '@syncfusion/ej2-base';
import { loadChartTheme } from './theme-color';
Chart.Inject(ColumnSeries, Category, DataLabel, Legend);

/**
 * Sample for the allowDecimals axis property.
 */
(window as any).default = (): void => {
    loadCultureFiles();

    /** Lists the Y-axis labels below the chart and marks the ones that no medal count can have. */
    const showLabels = (): void => {
        const host: HTMLElement = document.getElementById('axisLabels');
        if (!host) { return; }
        host.innerHTML = '';
        (chart.primaryYAxis as Axis).visibleLabels.forEach((label: VisibleLabels) => {
            const chip: HTMLElement = document.createElement('span');
            const isDecimal: boolean = label.value % 1 !== 0;
            chip.className = 'ad-chip' + (isDecimal ? ' ad-chip-decimal' : '');
            chip.textContent = label.text as string;
            chip.title = isDecimal ? 'No country can win ' + label.text + ' medals' : label.text + ' medals';
            host.appendChild(chip);
        });
        document.getElementById('allowDecimalsValue').textContent = String(chart.primaryYAxis.allowDecimals);
    };

    /** Final medal table of the Milano Cortina 2026 Winter Olympics, countries ranked 14th to 17th. */
    const medalTable: Object[] = [
        { country: 'Australia', gold: 3, silver: 2, bronze: 1 },
        { country: 'Great Britain', gold: 3, silver: 1, bronze: 1 },
        { country: 'Czechia', gold: 2, silver: 2, bronze: 1 },
        { country: 'Slovenia', gold: 2, silver: 1, bronze: 1 }
    ];
    // Data labels show that every value is a whole number.
    const dataLabel: Object = { visible: true, position: 'Outer', font: { size: '13px', fontWeight: '600' } };

    let chart: Chart = new Chart({
        //Initializing Primary X Axis
        primaryXAxis: {
            valueType: 'Category',
            majorGridLines: { width: 0 },
            majorTickLines: { width: 0 }
        },
        //Initializing Primary Y Axis
        primaryYAxis: {
            title: 'Number of medals',
            // Medals are whole numbers, so the axis must not show labels such as 0.5 or 1.5.
            allowDecimals: false,
            lineStyle: { width: 0 },
            majorTickLines: { width: 0 },
            majorGridLines: { dashArray: '4,4' }
        },
        chartArea: { border: { width: 0 } },
        //Initializing Chart Series
        series: [
            {
                type: 'Column', dataSource: medalTable, xName: 'country', yName: 'gold', name: 'Gold', fill: '#D4A017',
                columnWidth: 0.7, columnSpacing: 0.08, cornerRadius: { topLeft: 6, topRight: 6 }, marker: { dataLabel: dataLabel }
            },
            {
                type: 'Column', dataSource: medalTable, xName: 'country', yName: 'silver', name: 'Silver', fill: '#9CA3AF',
                columnWidth: 0.7, columnSpacing: 0.08, cornerRadius: { topLeft: 6, topRight: 6 }, marker: { dataLabel: dataLabel }
            },
            {
                type: 'Column', dataSource: medalTable, xName: 'country', yName: 'bronze', name: 'Bronze', fill: '#B87333',
                columnWidth: 0.7, columnSpacing: 0.08, cornerRadius: { topLeft: 6, topRight: 6 }, marker: { dataLabel: dataLabel }
            }
        ],
        //Initializing Chart title
        title: 'Milano Cortina 2026 Winter Olympics – Medals Won, Ranks 14 to 17',
        subTitle: 'Source: Milano Cortina 2026 final medal table, olympics.com',
        legendSettings: { visible: true, position: 'Top' },
        width: Browser.isDevice ? '100%' : '85%',
        // Draws the decimal labels in red, because a medal count can never be a fraction.
        axisLabelRender: (args: IAxisLabelRenderEventArgs) => {
            if (args.axis.name === 'primaryYAxis' && args.value % 1 !== 0) {
                args.labelStyle.color = '#DC2626';
                args.labelStyle.fontWeight = '600';
            }
        },
        load: (args: ILoadedEventArgs) => {
            loadChartTheme(args);
        },
        loaded: () => {
            showLabels();
        }
    });
    chart.appendTo('#container');

    // Toggles the allowDecimals property of the Y axis.
    let allowDecimals: Switch = new Switch({
        checked: false,
        change: (args: ChangeEventArgs) => {
            chart.primaryYAxis.allowDecimals = args.checked;
            chart.refresh();
        }
    });
    allowDecimals.appendTo('#allowDecimals');
};
