import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { defaultSuggestions } from './promptResponseData';
import { getAIResponse } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let quoteAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Summarize the key points of quote reply',
            'How do I quote part of an answer?'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    quoteAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let response = await getAIResponse(args, abortController);
        quoteAIAssistView.addPromptResponse(response);
        quoteAIAssistView.promptSuggestions = defaultSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-blockquote"></div>' +
            '<h3>Quote Reply</h3>' +
            '<i>Select text in an answer, then choose Quote in reply or press Alt+Q.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
