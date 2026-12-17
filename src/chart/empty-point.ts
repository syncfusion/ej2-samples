import { loadCultureFiles } from '../common/culture-loader';
import {
    Chart, LineSeries, SplineSeries, BarSeries, AreaSeries, ColumnSeries, Category, Legend, DataLabel, Tooltip,
    ChartSeriesType, EmptyPointMode, ILoadedEventArgs, IAxisLabelRenderEventArgs
} from '@syncfusion/ej2-charts';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { TextBox, ChangedEventArgs } from '@syncfusion/ej2-inputs';
import { Browser } from '@syncfusion/ej2/base';
import { loadChartTheme } from './theme-color';
Chart.Inject(LineSeries, SplineSeries, BarSeries, AreaSeries, ColumnSeries, Category, Legend, DataLabel, Tooltip);

/**
 * Sample for Empty Points with null X values (xValueMode, xValueText) and null Y values (mode)
 */
/**
 * Theme-aware colours for the sample. Resolved from the active chart theme inside the chart's load event,
 * so the series, labels, tooltip and axes follow every theme switch (light, dark and high contrast).
 */
let emptyPointAccent: any = '#D81B60';

const getEmptyPointPalette = (theme: string): { series: string, empty: string, accent: string, text: string, muted: string, grid: string, tipFill: string, tipText: string } => {
    const name: string = (theme || '').toLowerCase();
    const contrast: boolean = name.indexOf('contrast') > -1;
    const dark: boolean = contrast || name.indexOf('dark') > -1;
    // [series light, series dark, empty-point light, empty-point dark, missing label light, missing label dark]
    const accents: { [key: string]: string[] } = {
        material3: ['#6200EE', '#BB86FC', '#FF9800', '#FFB74D', '#D81B60', '#FF5C8D'],
        tailwind: ['#4F46E5', '#818CF8', '#F59E0B', '#FCD34D', '#E11D48', '#FB7185'],
        fluent2: ['#7C3AED', '#A78BFA', '#0EA5A4', '#2DD4BF', '#D13438', '#FF6B6B'],
        bootstrap5: ['#FD7E14', '#FFA94D', '#6F42C1', '#B197FC', '#DC3545', '#FF6B7A'],
        highcontrast: ['#00E5FF', '#00E5FF', '#FFEA00', '#FFEA00', '#FF4081', '#FF4081']
    };
    const key: string = contrast ? 'highcontrast' : ['tailwind', 'fluent2', 'bootstrap5'].filter((k: string) => name.indexOf(k) === 0)[0] || 'material3';
    const c: string[] = accents[key];
    const i: number = dark ? 1 : 0;
    return {
        series: c[i], empty: c[2 + i], accent: c[4 + i],
        text: contrast ? '#FFFFFF' : dark ? '#F3F4F6' : '#1F2937', muted: contrast ? '#FFFFFF' : dark ? '#9CA3AF' : '#6B7280',
        grid: contrast ? '#6B7280' : dark ? '#374151' : '#E5E7EB',
        tipFill: contrast ? '#FFFFFF' : dark ? '#F9FAFB' : '#111827', tipText: contrast || dark ? '#111827' : '#FFFFFF'
    };
};

const applyEmptyPointTheme = (chart: any): void => {
    const p: any = getEmptyPointPalette(chart.theme);
    const label: any = { color: p.muted, fontFamily: 'inherit', size: '12px' };
    emptyPointAccent = p.accent;
    chart.background = 'transparent';
    chart.titleStyle = { color: p.text, fontWeight: '600', size: '16px', fontFamily: 'inherit' };
    chart.subTitleStyle = { color: p.muted, size: '12px', fontFamily: 'inherit' };
    chart.chartArea.border.width = 0;
    chart.primaryXAxis.labelStyle = label;
    chart.primaryXAxis.lineStyle = { width: 1, color: p.grid };
    chart.primaryYAxis.labelStyle = label;
    chart.primaryYAxis.titleStyle = { color: p.muted, fontWeight: '500', size: '12px', fontFamily: 'inherit' };
    chart.primaryYAxis.majorGridLines = { width: 1, color: p.grid, dashArray: '3,3' };
    chart.tooltip.fill = p.tipFill;
    chart.tooltip.border = { width: 0 };
    chart.tooltip.textStyle = { color: p.tipText, size: '12px', fontFamily: 'inherit' };
    chart.tooltip.headerTextStyle = { color: p.tipText, fontWeight: '600', size: '12px', fontFamily: 'inherit' };
    const series: any = chart.series[0];
    series.fill = p.series;
    series.emptyPointSettings.fill = p.empty;
    series.emptyPointSettings.border = { width: 2, color: p.empty };
    const callout: HTMLElement = document.getElementById('empty-point-callout');
    if (callout) {
        callout.style.setProperty('--ep-accent', p.accent);
        callout.style.setProperty('--ep-tint', p.accent + '26');
        callout.style.setProperty('--ep-text', p.text);
        callout.style.setProperty('--ep-muted', p.muted);
        callout.style.setProperty('--ep-line', p.grid);
    }
};

// Adds the original record values to the tooltip and flags the missing X or Y field.
const describeValue = (value: any): string => value === null ? 'null' : value === undefined ? 'undefined' : value === '' ? '"" (empty string)' : String(value);
const describeMissingPoint = (args: any): void => {
    const raw: any = args.data && args.data.rawData;
    if (!raw) { return; }
    const missingX: boolean = raw.x === null || raw.x === undefined || raw.x === '';
    const missingY: boolean = raw.y === null || raw.y === undefined;
    if (missingX) { args.headerText = args.headerText + ' (X = ' + describeValue(raw.x) + ')'; }
    args.text = 'Total medals: <b>' + describeValue(raw.y) + '</b>' + (missingY ? ' (missing Y)' : '');
};

// Highlights only the label of the record whose X value is missing (the xValueText replacement) on the category axis.
const highlightMissingXLabel = (args: any): void => {
    const settings: any = args.axis.series[0].emptyPointSettings;
    if (args.axis.name === 'primaryXAxis' && settings.xValueMode === 'Show' && settings.xValueText && args.text === settings.xValueText) {
        args.labelStyle.color = emptyPointAccent;
        args.labelStyle.fontWeight = '700';
    }
};

(window as any).default = (): void => {
    loadCultureFiles();
    const defaultText: string = 'Unknown country';
    const records: { x: string, y: number }[] = [
        { x: 'United States', y: 113 },
        { x: 'China', y: 89 },
        { x: 'Japan', y: 58 },
        { x: null, y: 64 },
        { x: 'ROC', y: 71 },
        { x: 'Australia', y: 46 },
        { x: 'Netherlands', y: null },
        { x: 'France', y: 33 },
        { x: 'Germany', y: 37 },
        { x: 'Italy', y: 40 }
    ];
    const chart: Chart = new Chart({
        //Initializing Primary X and Y Axis
        primaryXAxis: {
            valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 },
            labelIntersectAction: Browser.isDevice ? 'Rotate45WithTrim' : 'Trim', edgeLabelPlacement: 'Shift'
        },
        primaryYAxis: {
            title: 'Total medals', minimum: 0, maximum: 120, interval: 20,
            lineStyle: { width: 0 }, majorTickLines: { width: 0 }
        },
        chartArea: { border: { width: 0 } },
        //Initializing Chart Series
        series: [{
            type: 'Column', name: 'Total medals', xName: 'x', yName: 'y', width: 2.5,
            dataSource: records,
            marker: { visible: false, width: 7, height: 7, isFilled: true, dataLabel: { visible: true, position: 'Outer' } },
            emptyPointSettings: {
                mode: 'Gap', xValueMode: 'Show', xValueText: defaultText,
                fill: '#EF4444', border: { width: 2, color: '#EF4444' }
            }
        }],
        legendSettings: { visible: false },
        //Initializing Chart title
        title: 'Tokyo 2020 Olympic medal table',
        subTitle: 'Total medals won by leading nations, including records with a missing country name or medal count.',
        tooltip: { enable: true, header: '${point.x}', format: 'Total medals: <b>${point.y}</b>' },
        width: '100%',
        axisLabelRender: (args: IAxisLabelRenderEventArgs) => { highlightMissingXLabel(args); },
        tooltipRender: (args: any) => { describeMissingPoint(args); },
        load: (args: ILoadedEventArgs) => {
            loadChartTheme(args);
        applyEmptyPointTheme(args.chart);
        }
    });
    chart.appendTo('#container');

    const seriesType: DropDownList = new DropDownList({
        index: 0, width: '100%',
        change: () => {
            chart.series[0].type = <ChartSeriesType>seriesType.value;
            chart.series[0].opacity = seriesType.value === 'Area' ? 0.6 : 1;
            chart.series[0].marker.visible = seriesType.value !== 'Column' && seriesType.value !== 'Bar';
            chart.refresh();
        }
    });
    seriesType.appendTo('#SelectSeriesType');

    const mode: DropDownList = new DropDownList({
        index: 0, width: '100%',
        change: () => {
            chart.series[0].emptyPointSettings.mode = <EmptyPointMode>mode.value;
            chart.refresh();
        }
    });
    mode.appendTo('#emptypointmode');

    const xValueMode: DropDownList = new DropDownList({
        index: 2, width: '100%',
        change: () => {
            chart.series[0].emptyPointSettings.xValueMode = <any>xValueMode.value;
            xValueText.enabled = xValueMode.value === 'Show';
            chart.refresh();
        }
    });
    xValueMode.appendTo('#xvaluemode');

    const xValueText: TextBox = new TextBox({
        value: defaultText, placeholder: 'Enter label text', width: '100%',
        change: (args: ChangedEventArgs) => {
            chart.series[0].emptyPointSettings.xValueText = args.value ? args.value.trim() : '';
            chart.refresh();
        }
    });
    xValueText.appendTo('#xvaluetext');
};
