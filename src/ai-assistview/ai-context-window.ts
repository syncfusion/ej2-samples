import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { contextWindowSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();


    let abortController: AbortController;
    let defaultAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: contextWindowSuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    defaultAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        defaultAIAssistView.addPromptResponse(result.response, true);
        defaultAIAssistView.promptSuggestions = contextWindowSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-display"></div>' +
            '<h3>Context Window</h3>' +
            '<i>Send a few prompts and watch the context window indicator as the conversation grows.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
