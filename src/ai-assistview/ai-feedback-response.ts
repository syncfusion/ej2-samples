import { loadCultureFiles } from '../common/culture-loader';

import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { feedbackSuggestions } from './promptResponseData';
import { getAIResponse } from '../common/ai-service';

/**
 * Feedback Response sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let abortController: AbortController;

    const feedbackAIAssistView: AIAssistView = new AIAssistView({
        showConversationHistory: true,
        promptPlaceholder: 'Type your prompt for assistance...',
        promptSuggestions: feedbackSuggestions,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent,
        promptRequest: onPromptRequest
    });
    feedbackAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs): Promise<void> {
        abortController = new AbortController();
        const response: any = await getAIResponse(args, abortController);
        if (response === null) { return; }
        feedbackAIAssistView.promptSuggestions = feedbackSuggestions;
        feedbackAIAssistView.addPromptResponse(response);
    }

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon"></div>
                    <h3>AI Assistance</h3>
                    <i>Your everyday AI companion.</i>
                </div>`;
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
