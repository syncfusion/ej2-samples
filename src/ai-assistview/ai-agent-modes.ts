import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { agentModeSuggestions, customAgents } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();


    let abortController: AbortController;
    let agentModes = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: agentModeSuggestions,
        agentModeSettings: {
            enable: true
        },
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    agentModes.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        agentModes.addPromptResponse(result.response, true);
        agentModes.promptSuggestions = agentModeSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-agent"></div>' +
            '<h3>Agent Modes</h3>' +
            '<i>Choose Ask, Plan, Agent, Researcher, or Writer, then send a prompt in that mode.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
