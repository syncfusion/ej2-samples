import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let mathAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Derive the quadratic formula',
            'Compound interest: 10,000 at 7% a year plus 500 a month for 10 years',
            'Explain the Fourier transform with its formula'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    mathAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        mathAIAssistView.addPromptResponse(result.response, true);
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-calculation"></div>' +
            '<h3>Math Equations</h3>' +
            '<i>LaTeX formulas in answers render with KaTeX.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
