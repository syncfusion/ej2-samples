import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { modelPickerSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();


    let abortController: AbortController;
    let models = [
        { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast, low-cost model for everyday questions.', contextWindow: 128000 },
        { id: 'gpt-4o', name: 'GPT-4o', description: 'Stronger model for longer, detailed answers.', contextWindow: 128000 },
        { id: 'o3-mini', name: 'o3-mini', description: 'Reasoning model for step-by-step analysis.', contextWindow: 200000, reasoning: true },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast model with a large context ', contextWindow: 1000000 }
    ];
    let modelPicker = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: modelPickerSuggestions,
        models: models,
        selectedModel: 'gpt-4o-mini',
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    modelPicker.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        modelPicker.addPromptResponse(result.response, true);
        modelPicker.promptSuggestions = modelPickerSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-ai-chat"></div>' +
            '<h3>Model Picker</h3>' +
            '<i>Choose an AI model from the picker before sending your prompt to compare responses across models.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
