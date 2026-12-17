import { loadCultureFiles } from '../common/culture-loader';
import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let thinkingAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        prompts: [{
            prompt: 'Should I refactor this module now or ship the bug fix first?',
            response: 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.'
        }],
        promptSuggestions: [
            'Should I refactor this module now or ship the bug fix first?',
            'Walk through how to choose between two implementation options'
        ],
        showToolCalls: true,
        showReasoning: true,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    thinkingAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        thinkingAIAssistView.addPromptResponse(result.response, true);
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-brain"></div>' +
            '<h3>Chain of Thoughts</h3>' +
            '<i>Ask a decision question to see the assistant reason through each step before answering.</i>' +
            '</div>';
    }
};
