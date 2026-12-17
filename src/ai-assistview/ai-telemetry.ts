import { loadCultureFiles } from '../common/culture-loader';

import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { telemetrySuggestions  } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

/**
 * Telemetry sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let abortController: AbortController;
    let telemetryAIAssistView: AIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: telemetrySuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent,
        showResponseMetrics: true
    });
    telemetryAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        var result = await getOpenAIModelAssistview(args, abortController);
        telemetryAIAssistView.addPromptResponse(result.response, true);
        telemetryAIAssistView.promptSuggestions = telemetrySuggestions;
    }

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Telemetry</h3>
                    <i>Send a prompt or pick a suggestion to see telemetry metrics for the turn.</i>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
