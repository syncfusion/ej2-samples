import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { voiceModeSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();


    let abortController: AbortController;
    let voiceAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: voiceModeSuggestions,
        voiceSettings: {
            enable: true
        },
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    voiceAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        voiceAssistView.addPromptResponse(result.response, true);
        voiceAssistView.promptSuggestions = voiceModeSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-audio-lines"></div>' +
            '<h3>Voice Mode</h3>' +
            '<i>Use the voice button to talk, or pick a suggestion. The answer is spoken back and listening continues.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
