import { loadCultureFiles } from '../common/culture-loader';

import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { defaultPromptResponseData, defaultSuggestions  } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';

/**
 * Default sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    let abortController: AbortController;
    let defaultAIAssistView: AIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: defaultSuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    defaultAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let foundPrompt = defaultPromptResponseData.find((promptObj: any) => promptObj.prompt === args.prompt);
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        defaultAIAssistView.addPromptResponse(result.response);
        defaultAIAssistView.promptSuggestions = foundPrompt?.suggestions || defaultSuggestions;
    }

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon"></div>
                    <h3>AI Assistance</h3>
                    <i>To get started, provide input or choose a suggestion.</i>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
