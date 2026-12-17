import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let diagramsAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Draw the OAuth authorization code flow as a sequence diagram',
            'Draw a CI/CD pipeline as a flowchart',
            'Draw the states of an online order'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    diagramsAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        diagramsAIAssistView.addPromptResponse(result.response, true);
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-chart-2d-line"></div>' +
            '<h3>Mermaid Diagrams</h3>' +
            '<i>A mermaid block in an answer renders as a diagram card.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
