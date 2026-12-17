import { loadCultureFiles } from '../common/culture-loader';
import { AIAssistView, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

(window as any).default = (): void => {
    loadCultureFiles();

let abortController: AbortController;
let promptsData = [
    {
        prompt: "What is AI?",
        response: `AI stands for Artificial Intelligence, enabling machines to mimic human intelligence for tasks such as learning, problem-solving, and decision-making.`
    }
];
// Initialize AI AssistView
let aiAssistView = new AIAssistView({
        showConversationHistory: true,
     responseToolbarSettings: {
        items: [
            { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
            { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
            { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
            { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
        ],
    },
    conversationStorage: 'Memory',
    prompts: promptsData,
    stopRespondingClick: stopAIResponse,
    promptRequest: onPromptRequest
});

async function onPromptRequest(args: PromptRequestEventArgs): Promise<void> {
        if (!aiAssistView) return;
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        aiAssistView.addPromptResponse(result.response);
    }

function stopAIResponse() {
    if (abortController) {
        abortController.abort();
    }
}

 // Render AI AssistView
 aiAssistView.appendTo('#aiAssistView');
};