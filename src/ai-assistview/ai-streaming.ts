import { loadCultureFiles } from '../common/culture-loader';
import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { streamingSuggestions, streamingData } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

/**
 * streaming sample
 */

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let streamingAIAssistView: AIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: streamingSuggestions,
        promptRequest: onPromptRequest,
        bannerTemplate: bannerContent,
        stopRespondingClick: stopAIResponse
    });
    streamingAIAssistView.appendTo('#streamAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let streamingResponse = streamingData.find((data: any) => data.prompt === args.prompt);
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        streamingAIAssistView.addPromptResponse(result.response);
        streamingAIAssistView.promptSuggestions = streamingResponse ? streamingResponse.suggestions : streamingSuggestions;
    }

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon"></div>
                    <h3>AI Assistance</h3>
                    <i>Update real-time responses with chunked streaming updates.</i>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
