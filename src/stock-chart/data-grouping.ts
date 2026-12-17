import { loadCultureFiles } from '../common/culture-loader';
import { StockChart, DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping, IStockChartEventArgs } from '@syncfusion/ej2-charts';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { loadStockChartTheme } from './theme-color';

StockChart.Inject(DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping);

type IntervalType = 'Hours' | 'Days' | 'Weeks' | 'Months';

interface IntervalOption { text: string; label: string; type: IntervalType; multiple: number; }
interface RangeOption { text: string; label: string; days: number; }
interface HourlyBar { x: Date; open: number; high: number; low: number; close: number; }

const HOUR_MS: number = 3600000;
const DAY_MS: number = 24 * HOUR_MS;
const TOTAL_POINTS: number = 26280; // 3 years x 365 days x 24 hours

const intervals: IntervalOption[] = [
    { text: '1H', label: '1 Hour', type: 'Hours', multiple: 1 },
    { text: '4H', label: '4 Hours', type: 'Hours', multiple: 4 },
    { text: '12H', label: '12 Hours', type: 'Hours', multiple: 12 },
    { text: '1D', label: '1 Day', type: 'Days', multiple: 1 },
    { text: '1W', label: '1 Week', type: 'Weeks', multiple: 1 },
    { text: '1M', label: '1 Month', type: 'Months', multiple: 1 }
];

// 'days' is the length of the window that ends at the last data point. 0 means the whole data set.
const ranges: RangeOption[] = [
    { text: '5D', label: '5 Days', days: 5 },
    { text: '1M', label: '1 Month', days: 30 },
    { text: '3M', label: '3 Months', days: 91 },
    { text: '6M', label: '6 Months', days: 182 },
    { text: '1Y', label: '1 Year', days: 365 },
    { text: 'All', label: 'All', days: 0 }
];

/**
 * Generates deterministic hourly OHLC data (no random values between page loads).
 * The first bar is 2022-01-02 00:00 and the last bar is 2024-12-31 23:00 .
 */
function generateHourlyData(): HourlyBar[] {
    const data: HourlyBar[] = [];
    const start: number = new Date(2022, 0, 2).getTime();
    let seed: number = 20220102;
    const random: () => number = (): number => {
        seed = (seed + 0x6D2B79F5) | 0;
        let t: number = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Smooth market cycles plus a mean-reverting random walk keep the price in a realistic band.
    const target: (i: number) => number = (i: number): number =>
        150 + 35 * Math.sin(i / 3600) + 15 * Math.sin(i / 640) + i * 0.0009;
    let deviation: number = 0;
    let price: number = target(0);
    for (let i: number = 0; i < TOTAL_POINTS; i++) {
        const open: number = price;
        deviation = deviation * 0.985 + (random() - 0.5) * 2.4;
        const close: number = Math.max(5, target(i + 1) + deviation);
        const high: number = Math.max(open, close) * (1 + random() * 0.004);
        const low: number = Math.min(open, close) * (1 - random() * 0.004);
        data.push({ x: new Date(start + i * HOUR_MS), open: round(open), high: round(high), low: round(low), close: round(close) });
        price = close;
    }
    return data;
}

function round(value: number): number {
    return Math.round(value * 100) / 100;
}

/** Start of the data-grouping bucket (browser local time, weeks start on Sunday) the date belongs to. */
function bucketStart(date: Date, interval: IntervalOption): number {
    const y: number = date.getFullYear();
    const m: number = date.getMonth();
    const d: number = date.getDate();
    switch (interval.type) {
    case 'Hours':
        return new Date(y, m, d, Math.floor(date.getHours() / interval.multiple) * interval.multiple).getTime();
    case 'Days':
        return new Date(y, m, d).getTime();
    case 'Weeks':
        return new Date(y, m, d - date.getDay()).getTime();
    default:
        return new Date(y, m, 1).getTime();
    }
}

function countBars(data: HourlyBar[], interval: IntervalOption): number {
    let count: number = 0;
    let last: number = NaN;
    for (const bar of data) {
        const key: number = bucketStart(bar.x, interval);
        if (key !== last) {
            count++;
            last = key;
        }
    }
    return count;
}

function formatDate(date: Date): string {
    const pad: (n: number) => string = (n: number): string => (n < 10 ? '0' : '') + n;
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

/**
 * Sample for Stock Chart data grouping with interval and range selection
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const hourlyData: HourlyBar[] = generateHourlyData();
    const dataStart: Date = hourlyData[0].x;
    // Exclusive end of the data (the instant after the last hourly bar).
    const dataEnd: Date = new Date(hourlyData[hourlyData.length - 1].x.getTime() + HOUR_MS);
    const totalBarsCache: { [key: string]: number } = {};

    let selectedInterval: IntervalOption = intervals[3];
    let selectedRange: RangeOption = ranges[1];

    const info: HTMLElement = document.getElementById('dg-info');

    /** Returns the [from, to) window of the selected range, `to` being exclusive. */
    const getWindow: () => { from: Date, to: Date } = () => {
        if (selectedRange.days === 0) {
            return { from: dataStart, to: dataEnd };
        }
        return { from: new Date(dataEnd.getTime() - selectedRange.days * DAY_MS), to: dataEnd };
    };

    const visibleData: () => HourlyBar[] = (): HourlyBar[] => {
        const win: { from: Date, to: Date } = getWindow();
        const from: number = win.from.getTime();
        const to: number = win.to.getTime();
        return hourlyData.filter((bar: HourlyBar) => bar.x.getTime() >= from && bar.x.getTime() < to);
    };

    const groupingSettings: () => object = (): object => ({
        enabled: true,
        // Always group, using exactly the selected interval instead of a size picked from the plot width.
        forced: true,
        // A tiny pixel width keeps the plot-width capacity larger than any bar count, so the single unit below is always used.
        groupPixelWidth: 0.001,
        approximation: 'Ohlc',
        units: [{ intervalType: selectedInterval.type, intervals: [selectedInterval.multiple] }]
    });

    const chip: (text: string) => string = (text: string): string =>
        '<span style="display: inline-block; padding: 1px 10px; margin-right: 4px; border-radius: 10px; background: #4f46e5; ' +
        'color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">' + text + '</span>';

    const updateInfo: (inView: HourlyBar[]) => void = (inView: HourlyBar[]): void => {
        const key: string = selectedInterval.text;
        if (totalBarsCache[key] === undefined) {
            totalBarsCache[key] = countBars(hourlyData, selectedInterval);
        }
        const win: { from: Date, to: Date } = getWindow();
        const viewBars: number = countBars(inView, selectedInterval);
       info.innerHTML =
    chip('Interval ' + selectedInterval.text.toLowerCase()) +
    '<span class="dg-stat">' +
        totalBarsCache[key].toLocaleString('en-US') +
        ' bars aggregated from ' +
        hourlyData.length.toLocaleString('en-US') +
        ' hourly points' +
    '</span>' +
    '<span class="dg-sep" aria-hidden="true">  </span>' +
    chip('Range ' + selectedRange.text) +
    '<span class="dg-stat">' +
        formatDate(win.from) + ' to ' + formatDate(win.to) +
        ', ' + viewBars.toLocaleString('en-US') +
        ' bars in view' +
    '</span>';
    };

    const stockChart: StockChart = new StockChart({
        title: 'NOVA/USD Price History',
        border: { width: 0 },
        chartArea: { border: { width: 0 } },
        primaryXAxis: {
            valueType: 'DateTime', majorGridLines: { width: 0 }, crosshairTooltip: { enable: true }, edgeLabelPlacement: 'Shift'
        },
        primaryYAxis: {
            title: 'Price (USD)', labelFormat: '${value}', opposedPosition: false, labelPosition: 'Outside', tickPosition: 'Outside',
            lineStyle: { width: 0 }, majorTickLines: { height: 0 },
            crosshairTooltip: { enable: true }
        },
        series: [{
            dataSource: visibleData(),    enableSolidCandles: true, xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', yName: 'close',
            type: 'Candle', dataGrouping: groupingSettings()
        }],
        enablePeriodSelector: false,
        enableSelector: false,
        tooltip: { enable: true },
        crosshair: { enable: true, lineType: 'Both' },
        zoomSettings: { enableSelectionZooming: true, enableMouseWheelZooming: true, enablePinchZooming: true, enablePan: true, mode: 'X' },
        load: (args: IStockChartEventArgs) => {
            loadStockChartTheme(args);
        }
    });
    stockChart.appendTo('#container');
    updateInfo(stockChart.series[0].dataSource as HourlyBar[]);

    const apply: () => void = (): void => {
        const inView: HourlyBar[] = visibleData();
        stockChart.series[0].dataSource = inView;
        stockChart.series[0].dataGrouping = groupingSettings();
        stockChart.refresh();
        updateInfo(inView);
    };

    const intervalList: DropDownList = new DropDownList({
        dataSource: intervals.map((i: IntervalOption) => ({ text: i.text, label: i.label })),
        fields: { text: 'label', value: 'text' },
        value: selectedInterval.text,
        width: '100%',
        popupHeight: '260px',
        change: (args: ChangeEventArgs) => {
            selectedInterval = intervals.filter((i: IntervalOption) => i.text === args.value)[0];
            apply();
        }
    });
    intervalList.appendTo('#dg-interval');

    const rangeList: DropDownList = new DropDownList({
        dataSource: ranges.map((r: RangeOption) => ({ text: r.text, label: r.label })),
        fields: { text: 'label', value: 'text' },
        value: selectedRange.text,
        width: '100%',
        popupHeight: '260px',
        change: (args: ChangeEventArgs) => {
            selectedRange = ranges.filter((r: RangeOption) => r.text === args.value)[0];
            apply();
        }
    });
    rangeList.appendTo('#dg-range');
};
