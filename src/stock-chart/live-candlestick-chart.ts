import { loadCultureFiles } from '../common/culture-loader';
import { StockChart, DateTime, Export, CandleSeries, LastValueLabel, IStockChartEventArgs } from '@syncfusion/ej2-charts';
import { loadStockChartTheme } from './theme-color';

StockChart.Inject(DateTime, Export, CandleSeries, LastValueLabel);

/**
 * Simulated one-minute candle in milliseconds.
 */
const ONE_MINUTE_MS: number = 60 * 1000;

/**
 * Tick frequency for updating the chart.
 * In a real app this would be approximately 60000 milliseconds.
 * For demo purposes it is 100 milliseconds so changes are visible quickly.
 */
const UPDATE_INTERVAL_MS: number = 100;

/**
 * After this many ticks, a brand-new one-minute candle is appended.
 */
const UPDATES_PER_CANDLE: number = 10;

/**
 * Animation is disabled for setData() because it is called frequently.
 */
const UPDATE_ANIMATION_DURATION: number = 0;

/**
 * Short animation when a new candle is added through addPoint().
 */
const ADD_ANIMATION_DURATION: number = 100;

/**
 * Multiplier used to amplify the random price walk so the chart
 * shows visible movement within the demo interval.
 */
const PRICE_MOVEMENT_MULTIPLIER: number = 2;

/**
 * Number of historical one-minute candles generated locally.
 */
const INITIAL_CANDLE_COUNT: number = 120;

/**
 * Starting price used when generating the historical data.
 */
const INITIAL_PRICE: number = 375;

/**
 * Local in-memory candle data, replacing an external API.
 */
let stockData: object[] = [];

/**
 * Reference to the rendered StockChart instance.
 */
let stockChart: StockChart = null;

/**
 * Interval ID for the dynamic update timer.
 */
let updateTimer: number = null;

/**
 * Counts ticks since the last candle was added.
 */
let updateIndex: number = 0;

/**
 * Prevents interval callbacks from updating a chart that is being
 * destroyed, reinitialized, or removed from the sample browser.
 */
let isSampleDisposing: boolean = false;

/**
 * Identifies the currently active sample initialization.
 * Timer callbacks from an earlier initialization are ignored.
 */
let sampleInstanceId: number = 0;

/**
 * Stores the beforeunload handler so it can be removed explicitly.
 */
let beforeUnloadHandler: (() => void) | null = null;

/*
 * =====================================================
 * HTML ELEMENTS
 * =====================================================
 *
 * Element lookups are performed inside each helper instead of being
 * cached at module-load time. The sample browser can replace the
 * control-section markup when the culture, theme, or selected sample
 * changes. Resolving elements for every update ensures that only the
 * currently mounted sample DOM is used.
 */

const ELEMENT_IDS = {
    stockChart: 'stockChart',
    connectionStatus: 'connection-status',
    candleStatus: 'candle-status',
    openValue: 'open-value',
    highValue: 'high-value',
    lowValue: 'low-value',
    closeValue: 'close-value',
    volumeValue: 'volume-value'
} as const;

/*
 * =====================================================
 * DISPLAY HELPERS
 * =====================================================
 */

function setElementValue(elementId: string, value: string): void {
    const element: HTMLElement | null = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

function updateConnectionStatus(message: string, statusClass: string): void {
    const element: HTMLElement | null = document.getElementById(ELEMENT_IDS.connectionStatus);
    if (!element) {
        return;
    }

    element.textContent = message;
    element.className = 'connection-status ' + statusClass;
}

function formatPrice(value: number): string {
    if (!isFinite(value)) {
        return '—';
    }

    return Number(value).toFixed(2);
}

function formatVolume(value: number): string {
    if (!isFinite(value)) {
        return '—';
    }

    return Number(value).toFixed(4);
}

function updateMarketValues(candle: any, status: string): void {
    if (!candle) {
        return;
    }

    setElementValue(ELEMENT_IDS.openValue, formatPrice(candle.open));
    setElementValue(ELEMENT_IDS.highValue, formatPrice(candle.high));
    setElementValue(ELEMENT_IDS.lowValue, formatPrice(candle.low));
    setElementValue(ELEMENT_IDS.closeValue, formatPrice(candle.close));
    setElementValue(ELEMENT_IDS.volumeValue, formatVolume(candle.volume));
    setElementValue(ELEMENT_IDS.candleStatus, status);
}

/**
 * Round a number to four decimal places.
 */
function correctFloat(value: number): number {
    return Number(value.toFixed(4));
}

/**
 * Generate a random number between the supplied minimum and maximum.
 */
function randomBetween(minimum: number, maximum: number): number {
    return minimum + Math.random() * (maximum - minimum);
}

/**
 * Return the timestamp representing the start of the current minute.
 */
function getCurrentMinute(): number {
    return Math.floor(Date.now() / ONE_MINUTE_MS) * ONE_MINUTE_MS;
}

/**
 * Build a single historical OHLCV candle.
 */
function createHistoricalCandle(timestamp: number, openingPrice: number): object {
    const movement: number = randomBetween(-1.5, 1.5);
    const close: number = correctFloat(Math.max(1, openingPrice + movement));
    const high: number = correctFloat(Math.max(openingPrice, close) + randomBetween(0.05, 0.7));
    const low: number = correctFloat(Math.max(1, Math.min(openingPrice, close) - randomBetween(0.05, 0.7)));

    return {
        x: new Date(timestamp),
        open: correctFloat(openingPrice),
        high: high,
        low: low,
        close: close,
        volume: correctFloat(randomBetween(1, 30))
    };
}

/**
 * Populate stockData with historical candles.
 */
function createInitialLocalData(): void {
    const currentMinute: number = getCurrentMinute();
    const startingTime: number = currentMinute - (INITIAL_CANDLE_COUNT - 1) * ONE_MINUTE_MS;
    let price: number = INITIAL_PRICE;

    stockData = [];

    for (let index: number = 0; index < INITIAL_CANDLE_COUNT; index++) {
        const timestamp: number = startingTime + index * ONE_MINUTE_MS;
        const candle: object = createHistoricalCandle(timestamp, price);

        stockData.push(candle);
        price = candle['close'];
    }
}

/**
 * Return whether the StockChart element remains mounted in the current DOM.
 *
 * During culture changes or sample navigation, the sample browser can remove
 * the existing element before the interval callback is executed. Checking
 * isConnected prevents callbacks from updating a detached chart.
 */
function isStockChartElementMounted(): boolean {
    const chartElement: HTMLElement | null = document.getElementById(ELEMENT_IDS.stockChart);

    return !!chartElement && chartElement.isConnected;
}

/**
 * Clear the dynamic update interval.
 */
function stopDynamicUpdates(): void {
    if (updateTimer !== null) {
        window.clearInterval(updateTimer);
        updateTimer = null;
    }
}

/**
 * Remove window-level event handlers registered by this sample.
 */
function removeSampleEvents(): void {
    if (beforeUnloadHandler !== null) {
        window.removeEventListener('beforeunload', beforeUnloadHandler);
        beforeUnloadHandler = null;
    }
}

/**
 * Remove the StockChart instance without allowing timer callbacks to update
 * the chart while its internal chart and series objects are being destroyed.
 */
function destroyStockChart(): void {
    const chartToDestroy: StockChart = stockChart;

    stockChart = null;

    if (!chartToDestroy || (chartToDestroy as any).isDestroyed) {
        return;
    }

    try {
        chartToDestroy.destroy();
    } catch (error) {
        // The sample browser may already have destroyed the StockChart.
    }
}

/**
 * Stop all work created by the current sample instance.
 *
 * This method is called before culture or theme reinitialization, during
 * browser unload, and when the dynamic timer detects that the sample DOM
 * has been removed while navigating to another sample.
 */
function disposeSample(): void {
    if (isSampleDisposing) {
        return;
    }

    isSampleDisposing = true;
    sampleInstanceId++;

    stopDynamicUpdates();
    removeSampleEvents();
    destroyStockChart();

    stockData = [];
    updateIndex = 0;
}

/**
 * Resolve the active Candle series that supports setData() and addPoint().
 *
 * The series object can remain temporarily accessible while its internal
 * Chart reference has already been destroyed. Therefore, the parent chart,
 * inner chart, series chart, and mounted element are all validated.
 */
function getCandleSeries(): any {
    if (isSampleDisposing || !stockChart || (stockChart as any).isDestroyed || !isStockChartElementMounted()) {
        return null;
    }

    try {
        const innerChart: any = (stockChart as any).chart;

        if (!innerChart || innerChart.isDestroyed || !innerChart.element || !innerChart.element.isConnected) {
            return null;
        }

        const stockSeries: any[] = (stockChart as any).series;
        const directSeries: any = stockSeries && stockSeries.length ? stockSeries[0] : null;

        if (
            directSeries &&
            directSeries.chart &&
            !directSeries.chart.isDestroyed &&
            typeof directSeries.setData === 'function' &&
            typeof directSeries.addPoint === 'function'
        ) {
            return directSeries;
        }

        const innerSeries: any = innerChart.series && innerChart.series.length ? innerChart.series[0] : null;

        if (
            innerSeries &&
            innerSeries.chart &&
            !innerSeries.chart.isDestroyed &&
            typeof innerSeries.setData === 'function' &&
            typeof innerSeries.addPoint === 'function'
        ) {
            return innerSeries;
        }
    } catch (error) {
        return null;
    }

    return null;
}

/**
 * Build an updated version of the current in-progress candle.
 * The opening price is preserved while the close, high, low, and volume
 * values are updated.
 */
function createUpdatedCandle(currentCandle: any): object {
    const movement: number = correctFloat((Math.random() - 0.5) * PRICE_MOVEMENT_MULTIPLIER);
    const newClose: number = correctFloat(Math.max(1, currentCandle.close + movement));

    return {
        x: currentCandle.x,
        open: currentCandle.open,
        high: correctFloat(Math.max(currentCandle.high, newClose)),
        low: correctFloat(Math.min(currentCandle.low, newClose)),
        close: newClose,
        volume: correctFloat(currentCandle.volume + randomBetween(0.01, 0.3))
    };
}

/**
 * Build the next one-minute candle, opening at the previous candle's close.
 */
function createNewCandle(previousCandle: any): object {
    const openingPrice: number = previousCandle.close;

    return {
        x: new Date(previousCandle.x.getTime() + ONE_MINUTE_MS),
        open: openingPrice,
        high: openingPrice,
        low: openingPrice,
        close: openingPrice,
        volume: correctFloat(randomBetween(0.1, 1))
    };
}

/**
 * Update the current Candle point through setData().
 */
function updateCurrentPoint(candle: object): boolean {
    const series: any = getCandleSeries();

    if (!series) {
        return false;
    }

    try {
        series.setData(candle, UPDATE_ANIMATION_DURATION);
        return true;
    } catch (error) {
        disposeSample();
        return false;
    }
}

/**
 * Append a new Candle point through addPoint().
 */
function addNewPoint(candle: object): boolean {
    const series: any = getCandleSeries();

    if (!series) {
        return false;
    }

    try {
        series.addPoint(candle, ADD_ANIMATION_DURATION);
        return true;
    } catch (error) {
        disposeSample();
        return false;
    }
}

/**
 * Update the current candle or append a new candle.
 *
 * The instance ID is captured when the interval is created. An interval
 * callback belonging to an earlier culture, theme, or sample instance
 * cannot update the newly created StockChart.
 */
function processDynamicUpdate(instanceId: number): void {
    if (instanceId !== sampleInstanceId || isSampleDisposing) {
        stopDynamicUpdates();
        return;
    }

    if (!isStockChartElementMounted()) {
        disposeSample();
        return;
    }

    if (!stockData.length || !getCandleSeries()) {
        return;
    }

    const lastIndex: number = stockData.length - 1;
    const currentCandle: any = stockData[lastIndex];
    const shouldAddNewCandle: boolean = updateIndex > 0 && updateIndex % UPDATES_PER_CANDLE === 0;

    if (shouldAddNewCandle) {
        const newCandle: object = createNewCandle(currentCandle);

        if (!addNewPoint(newCandle)) {
            return;
        }

        stockData.push(newCandle);
        updateMarketValues(newCandle as any, 'New simulated one-minute candle');
    } else {
        const updatedCandle: object = createUpdatedCandle(currentCandle);

        if (!updateCurrentPoint(updatedCandle)) {
            return;
        }

        stockData[lastIndex] = updatedCandle;
        updateMarketValues(updatedCandle as any, 'Current candle updated');
    }

    updateIndex++;
}

/**
 * Start the simulated dynamic update interval.
 */
function startDynamicUpdates(instanceId: number): void {
    stopDynamicUpdates();

    if (instanceId !== sampleInstanceId || isSampleDisposing || !getCandleSeries()) {
        return;
    }

    updateTimer = window.setInterval((): void => {
        processDynamicUpdate(instanceId);
    }, UPDATE_INTERVAL_MS);
}

/**
 * Register the browser-unload handler with a removable function reference.
 */
function addSampleEvents(): void {
    removeSampleEvents();

    beforeUnloadHandler = (): void => {
        disposeSample();
    };

    window.addEventListener('beforeunload', beforeUnloadHandler);
}

/**
 * Sample for dynamic data in StockChart using a local array.
 */
(window as any).default = (): void => {
    /*
     * The default function can be called again when the culture or theme
     * changes. Dispose the previous interval, events, data, and StockChart
     * before creating the next sample instance.
     */
    disposeSample();

    isSampleDisposing = false;
    sampleInstanceId++;

    const currentInstanceId: number = sampleInstanceId;

    loadCultureFiles();
    createInitialLocalData();
    addSampleEvents();

    updateConnectionStatus('Local data ready', 'connected');
    updateMarketValues(
        (stockData.length ? stockData[stockData.length - 1] : null) as any,
        stockData.length ? 'Local data loaded' : 'No local data available'
    );

    stockChart = new StockChart({
        width: '100%',
        height: '100%',
        title: 'Real-Time Stock Market Data',
        chartArea: {
            border: {
                width: 0
            }
        },
        primaryXAxis: {
            valueType: 'DateTime',
            intervalType: 'Auto',
            labelFormat: 'HH:mm',
            lineStyle: {
                color: 'transparent'
            },
            crosshairTooltip: {
                enable: false
            }
        },
        primaryYAxis: {
            labelPosition: 'Outside',
            lineStyle: {
                color: 'transparent'
            },
            majorTickLines: {
                color: 'transparent',
                height: 0
            },
            crosshairTooltip: {
                enable: false
            }
        },
        crosshair: {
            enable: false
        },
        tooltip: {
            enable: false
        },
        series: [
            {
                dataSource: stockData,
                type: 'Candle',
                xName: 'x',
                open: 'open',
                high: 'high',
                low: 'low',
                close: 'close',
                volume: 'volume',
                name: 'Local dynamic data',
                bullFillColor: '#90EE90',
                bearFillColor: '#FF7F7F',
                enableSolidCandles: true,
                border: {
                    width: 1
                },
                animation: {
                    enable: false
                },
                lastValueLabel: {
                    enable: true,
                    background: '#FF7F7F',
                    dashArray: '3,2',
                    lineWidth: 0.5,
                    font: {
                        color: '#ffffff',
                        size: '11px'
                    }
                }
            }
        ],
        seriesType: [],
        indicatorType: [],
        trendlineType: [],
        periods: [
            {
                text: '15m',
                interval: 15,
                intervalType: 'Minutes'
            },
            {
                text: '1h',
                interval: 1,
                intervalType: 'Hours',
                selected: true
            },
            {
                text: 'All'
            }
        ],
        enableCustomRange: false,
        load: (args: IStockChartEventArgs): void => {
            loadStockChartTheme(args);
        },
        loaded: (): void => {
            if (currentInstanceId !== sampleInstanceId || isSampleDisposing) {
                return;
            }

            startDynamicUpdates(currentInstanceId);
        }
    });

    stockChart.appendTo('#stockChart');
};
