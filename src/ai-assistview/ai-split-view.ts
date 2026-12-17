import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let splitViewAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Fix the month bug in utils.ts',
            'Add JSDoc comments to utils.ts'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    splitViewAIAssistView.appendTo('#aiAssistView');

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-split-vertical"></div>' +
            '<h3>Split View</h3>' +
            '<i>Open up to 6 conversations at once, arranged in 3 rows and 3 columns.</i>' +
            '</div>';
    }

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        splitViewAIAssistView.addPromptResponse(result.response, true);
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
