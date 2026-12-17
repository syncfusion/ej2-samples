import { loadCultureFiles } from '../common/culture-loader';
import {
    Chart, ColumnSeries, AxisBreak, AxisBreakSettingsModel, AxisBreakLineType, Category, DataLabel, Tooltip,
    ILoadedEventArgs
} from '@syncfusion/ej2-charts';
Chart.Inject(ColumnSeries, AxisBreak, Category, DataLabel, Tooltip);
import { CheckBox, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { DropDownList, ChangeEventArgs as DropDownChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { NumericTextBox, Slider, SliderChangeEventArgs, ColorPicker, ColorPickerEventArgs } from '@syncfusion/ej2-inputs';
import { Browser } from '@syncfusion/ej2-base';
import { loadChartTheme } from './theme-color';

/**
 * Sample for Axis Break
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let chart: Chart = new Chart({

        //Initializing Primary X Axis
        primaryXAxis: {
            valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 },
            labelIntersectAction: Browser.isDevice ? 'Rotate45' : 'Wrap'
        },

        //Initializing Primary Y Axis
        primaryYAxis: {
            title: 'Electricity generation (TWh)', labelFormat: 'n0', lineStyle: { width: 0 },
            majorTickLines: { width: 0 }, majorGridLines: { dashArray: '3,3' },
            breaks: [{
                enable: true, start: 5000, end: 10000, gap: 14, lineType: 'Wave', fill: '#CBD5E1', opacity: 1,
                border: { color: '#64748B', width: 1 }, amplitude: 4, frequency: 6
            }]
        },
        chartArea: { border: { width: 0 } },

        //Initializing Chart Series
        series: [{
            type: 'Column', name: 'Electricity generation', xName: 'country', yName: 'generation', columnWidth: 0.62,
            cornerRadius: { topLeft: 6, topRight: 6 },
            dataSource: [
                { country: 'China', generation: 10583.36 },
                { country: 'United States', generation: 4519.79 },
                { country: 'India', generation: 2081.60 },
                { country: 'Russia', generation: 1192.79 },
                { country: 'Japan', generation: 1029.86 },
                { country: 'Brazil', generation: 750.53 },
                { country: 'Canada', generation: 652.44 },
                { country: 'South Korea', generation: 624.66 },
                { country: 'France', generation: 569.98 },
                { country: 'Germany', generation: 500.47 }
            ],
            marker: { dataLabel: { visible: true, position: 'Outer', format: 'n0', font: { size: '11px', fontWeight: '600' } } }
        }],
        title: 'Top 10 Electricity Producers, 2025',
        subTitle: 'Source: Ember and Energy Institute – Statistical Review of World Energy, via Our World in Data',
        legendSettings: { visible: false },
        tooltip: { enable: true, header: '', format: '<b>${point.x}</b><br/>${point.y} TWh' },
        width: '100%',
        height: Browser.isDevice ? '340px' : '380px',
        load: (args: ILoadedEventArgs) => { loadChartTheme(args); }
    });
    chart.appendTo('#container');

    const yBreak: () => AxisBreakSettingsModel = (): AxisBreakSettingsModel => chart.primaryYAxis.breaks[0];

    let startBox: NumericTextBox = new NumericTextBox({
        value: 5000, min: 0, max: 10500, step: 500, format: 'n0', width: '100%',
        change: () => { yBreak().start = startBox.value; chart.dataBind(); }
    });
    startBox.appendTo('#breakStart');

    let endBox: NumericTextBox = new NumericTextBox({
        value: 10000, min: 0, max: 10500, step: 500, format: 'n0', width: '100%',
        change: () => { yBreak().end = endBox.value; chart.dataBind(); }
    });
    endBox.appendTo('#breakEnd');

    let enable: CheckBox = new CheckBox({
        checked: true,
        change: (args: ChangeEventArgs) => { yBreak().enable = args.checked; chart.dataBind(); }
    });
    enable.appendTo('#breakVisible');

    let lineType: DropDownList = new DropDownList({
        dataSource: ['Wave', 'ZigZag', 'Curve', 'Straight', 'None'], value: 'Wave', width: '100%',
        change: (args: DropDownChangeEventArgs) => { yBreak().lineType = args.value as AxisBreakLineType; chart.dataBind(); }
    });
    lineType.appendTo('#breakLineType');

    const gapSlider = document.getElementById('breakGap') as HTMLInputElement;

    gapSlider.oninput =
    gapSlider.onchange = () => {
        yBreak().gap = Number(gapSlider.value);
        chart.dataBind();
    };

    let fill: ColorPicker = new ColorPicker({
        value: '#CBD5E1', mode: 'Palette', showButtons: false,
        change: (args: ColorPickerEventArgs) => { yBreak().fill = args.currentValue.hex; chart.dataBind(); }
    });
    fill.appendTo('#breakFill');

    (document.getElementById('breakOpacity') as HTMLInputElement).oninput =
    (document.getElementById('breakOpacity') as HTMLInputElement).onchange =
    () => {
        yBreak().opacity = Number(
            (document.getElementById('breakOpacity') as HTMLInputElement).value
        );
        chart.dataBind();
    };
};
