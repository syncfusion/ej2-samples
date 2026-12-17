import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { DropDownList } from "@syncfusion/ej2-dropdowns";
import { defaultSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let selectedLoadingType = 'dot';
    let loadingTypeTemplates = {
        dot: '<div class="assistview-dot-loading"><span></span><span></span><span></span></div>',
        spinner: '<div class="assistview-spinner-loading"><div class="spinner"></div></div>',
        text: '<div class="assistview-status-loading">' +
                '<span class="status-1">🧠 Understanding request...</span>' +
                '<span class="status-2">✍️ Drafting response...</span>' +
                '<span class="status-3">🚀 Almost ready...</span>' +
              '</div>',
        textIndicator: '<div class="assistview-text-indicator">' +
                            '<span>Generating</span>' +
                            '<div class="assistview-dots"><span></span><span></span><span></span></div>' +
                       '</div>'
    };
    let currentAnimationTemplate = loadingTypeTemplates[selectedLoadingType];

    function bannerContent(): string {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <i>Explore different loading indicator types displayed while AI-generated responses are being processed.</i>
                </div>`;
    }

    let loadingAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        toolbarSettings: {
            items: [{ iconCss: 'e-icons e-refresh', align: 'Right' }],
            itemClicked: toolbarItemClicked
        },
        promptSuggestions: defaultSuggestions,
        responseAnimationTemplate: currentAnimationTemplate,
        stopRespondingClick: stopAIResponse,
        promptRequest: onPromptRequest
    });
    loadingAIAssistView.appendTo('#aiAssistView');

    let loadingTypeDropdown = new DropDownList({
        width: '220px',
        popupHeight: '200px',
        change: function (args) {
            selectedLoadingType = args.value;
            currentAnimationTemplate = loadingTypeTemplates[selectedLoadingType] || loadingTypeTemplates.dot;
            loadingAIAssistView.responseAnimationTemplate = currentAnimationTemplate;
            loadingAIAssistView.dataBind();
        }
    });
    loadingTypeDropdown.appendTo('#loadingType');

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let result = await getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        loadingAIAssistView.addPromptResponse(result.response);
        loadingAIAssistView.promptSuggestions = defaultSuggestions;
    }

    function toolbarItemClicked(args: any): void {
        if (args.item.iconCss === 'e-icons e-refresh') {
            loadingAIAssistView.prompts = [];
            loadingAIAssistView.promptSuggestions = defaultSuggestions;
            stopAIResponse();
        }
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
