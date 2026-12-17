import { loadCultureFiles } from '../common/culture-loader';
import { AIAssistView, ToolbarItemClickedEventArgs, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { Browser } from '@syncfusion/ej2/base';
import { Chart } from '@syncfusion/ej2/charts';
import { Grid } from '@syncfusion/ej2/grids';
import { generativeSuggestions, promptsData, toolSystemPrompt } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

/**
 * Generative UI sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let abortController: AbortController;
    const aiAssistViewInst = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        // promptSuggestionsHeader: "Suggested Prompts",
        promptSuggestions: generativeSuggestions,
        prompts: promptsData,
        toolbarSettings: {
            items: [ { iconCss: 'e-icons e-refresh', align: 'Right' } ],
            itemClicked: toolbarItemClicked
        },
        stopRespondingClick: stopAIResponse,
        showClearButton: true,
        promptRequest: onPromptRequest,
        uiTemplates: {
            'weather-card': (ctx: any): string => weatherCardMarkup((ctx && ctx.data) || {}),
            'chart-tool': (ctx: any): string => {
                window.setTimeout((): void => {
                    const host: HTMLElement = document.querySelector('.generative-aiassistview .chartContainer:not([data-rendered])') as HTMLElement;
                    if (host) {
                        mountChart(host, (ctx && ctx.data) || {});
                    }
                }, 0);
                return '<div class="chartContainer"></div>';
            },
            'grid-tool': (ctx: any): string => {
                window.setTimeout((): void => {
                    const host: HTMLElement = document.querySelector('.generative-aiassistview .gridContainer:not([data-rendered])') as HTMLElement;
                    if (host) {
                        mountGrid(host, (ctx && ctx.data) || {});
                    }
                }, 0);
                return '<div class="gridContainer"></div>';
            }
        }
    });

    function weatherCardMarkup(data: any): string {
        const defaults = {
            location: 'Unknown Location',
            temperature: '--',
            condition: '--',
            humidity: '--',
            windSpeed: '--'
        };
        const card = Object.assign({}, defaults, data || {});
        return `<div tabindex="0" class="e-card" id="weather_card" role="button">
            <div class="e-card-header">
                <div class="e-card-header-caption">
                    <div class="e-card-header-title">${card.location}</div>
                    <div class="e-card-sub-title">${card.condition}</div>
                </div>
            </div>
            <div class="e-card-header weather_report">
                <div class="e-card-header-image"></div>
                <div class="e-card-header-caption">
                    <div class="e-card-header-title">${card.temperature}</div>
                    <div class="e-card-sub-title">Humidity: ${card.humidity}</div>
                    <div class="e-card-sub-title">Wind: ${card.windSpeed}</div>
                </div>
            </div>
        </div>`;
    }

    function mountChart(chartElement: HTMLElement, args: any): void {
        if (!chartElement || chartElement.getAttribute('data-rendered')) { return; }
        chartElement.setAttribute('data-rendered', 'true');
        const chartArgs: any = args || {};
        const chartConfig = {
            dataSource: chartArgs.dataSource || chartArgs.data || [],
            xField: chartArgs.xField || chartArgs.xName,
            yField: chartArgs.yField || chartArgs.yName,
            chartType: chartArgs.chartType || chartArgs.type || 'Line'
        };
        if (chartConfig.chartType === 'Pie' || chartConfig.chartType === 'Doughnut') {
            chartConfig.chartType = 'Line';
        }
        const chart = new Chart({
            title: chartArgs.title || '',
            primaryXAxis: { valueType: 'Category', title: chartArgs.xAxisTitle || chartConfig.xField, labelIntersectAction: 'Rotate45' },
            primaryYAxis: { title: chartArgs.yAxisTitle || chartConfig.yField },
            tooltip: { enable: chartArgs.enableTooltip !== false },
            legendSettings: { visible: chartArgs.enableLegend !== false },
            series: [{
                type: chartConfig.chartType,
                dataSource: chartConfig.dataSource,
                xName: chartConfig.xField,
                yName: chartConfig.yField,
                marker: { visible: true }
            }]
        });
        chart.appendTo(chartElement);
    }

    function mountGrid(gridElement: HTMLElement, args: any): void {
        if (!gridElement || gridElement.getAttribute('data-rendered')) { return; }
        gridElement.setAttribute('data-rendered', 'true');
        const gridArgs: any = args || {};
        const rows: any = gridArgs.data || gridArgs.dataSource || gridArgs.gridData || [];
        const columns = gridArgs.columns || (rows.length ? Object.keys(rows[0]).map(function (field: string) {
            return {
                field: field,
                headerText: field,
                width: 150
            };
        }) : []);
        const grid = new Grid({
            dataSource: rows,
            columns: columns,
            allowPaging: false,
            pageSettings: { pageSize: 8 },
            width: 'fit-content'
        });
        grid.appendTo(gridElement);
    }

    aiAssistViewInst.appendTo('#aiAssistView');
    if (promptsData && promptsData.length) {
        showTools(aiAssistViewInst, promptsData[0].blocks || []);
    }

    function showTools(view: any, blocks: any[]): void {
        const tool: any = (blocks || []).filter((block: any) => block && block.blockType === 'tool')[0];
        const state: any = view.runtime && view.runtime.getState && view.runtime.getState();
        const threads: any = state && state.threads;
        const thread: any = threads && (threads[state.activeThreadId] || threads[Object.keys(threads)[0]]);
        if (!tool || !thread) {
            return;
        }
        Object.keys(thread.messages || {}).forEach((id: string) => {
            const node: any = thread.messages[id];
            if (!node || node.role !== 'assistant') {
                return;
            }
            node.parts = node.parts || [];
            if (node.parts.some((part: any) => part.type === 'ui')) {
                return;
            }
            const textIndex: number = node.parts.findIndex((part: any) => part.type === 'text');
            node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
                type: 'ui',
                uiId: tool.toolName + '-' + id,
                status: 'submitted',
                spec: {
                    type: tool.toolName,
                    title: (tool.props && tool.props.title) || tool.toolName,
                    data: tool.props || {}
                }
            });
        });
        if (view.threadView && view.threadView.refresh) {
            view.threadView.refresh();
        }
    }

    async function onPromptRequest(args: PromptRequestEventArgs): Promise<void> {
        try {
            const aiArgs: any = {
                prompt: args.prompt,
                systemPrompt: toolSystemPrompt
            };
            const reply: any = await getOpenAIModelAssistview(aiArgs, new AbortController());
            if (!reply) {
                return;
            }
            const aiData: any = JSON.parse(reply.response || '{}');
            const blocks: any[] = aiData.blocks || [{ blockType: 'text', content: 'We could not reach the AI service; please try again later.' }];
            aiAssistViewInst.addPromptResponse({ blocks: blocks } as any);
            showTools(aiAssistViewInst, blocks);
        } catch (error) {
            aiAssistViewInst.addPromptResponse('We could not reach the AI service; please try again later.');
        }
    }

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <i>Render interactive tools such as weather cards, charts, data grids etc directly inside AI responses.</i>
                </div>`;
    }

    function toolbarItemClicked(args: ToolbarItemClickedEventArgs) {
        if (args.item.iconCss === 'e-icons e-refresh') {
            aiAssistViewInst.prompts = [];
            aiAssistViewInst.promptSuggestions = generativeSuggestions;
            stopAIResponse();
        }
    }
    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
