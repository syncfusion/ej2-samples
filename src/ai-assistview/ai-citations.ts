import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { citationPromptSuggestions, citationSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();


    let abortController: AbortController;
    let citationView = new AIAssistView({
        showConversationHistory: true,
        prompts: [{
            prompt: citationSuggestions[0].prompt,
            response: citationSuggestions[0].response,
            sources: citationSuggestions[0].sources
        }],
        promptSuggestions: citationPromptSuggestions,
        showCitations: true,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    citationView.appendTo('#aiAssistView');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let cited = citationSuggestions.find(function (item: any) { return item.prompt === args.prompt; });
        let result = await getOpenAIModelAssistview(Object.assign({}, args, {
            systemPrompt: 'Answer the question and cite sources with bracketed numbers such as [1] and [2]. Keep the answer short and specific.'
        }), abortController);
        let response = result && result.response && result.response.indexOf('We could not reach the AI service') === -1
            ? result.response
            : (cited && cited.response);
        if (!response) {
            return;
        }
        citationView.addPromptResponse(response, true, cited ? { sources: cited.sources } : null);
        citationView.promptSuggestions = (cited && cited.suggestions) || citationPromptSuggestions;
    }

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-bookmark"></div>' +
            '<h3>Citations</h3>' +
            '<i>Pick a suggestion to see numbered citation chips in the answer and the sources they refer to.</i>' +
            '</div>';
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
