import { loadCultureFiles } from '../common/culture-loader';
import { AIAssistView, ToolbarItemClickedEventArgs, PromptRequestEventArgs } from '@syncfusion/ej2-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

(window as any).default = (): void => {
    loadCultureFiles();
// Initialize AI AssistView
let abortController: AbortController;
let aiAssistView = new AIAssistView({
        showConversationHistory: true,
    toolbarSettings: {
        items: [{ iconCss: 'e-icons e-refresh', align: 'Right' }],
        itemClicked: toolbarItemClicked,
    },
    enableAttachments: true,
    attachmentSettings: {
        saveUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Save',
        removeUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Remove'
    },
    speechToTextSettings: {
        enable: true
    },
    conversationStorage: 'Memory',
    bannerTemplate: bannerContent,
    stopRespondingClick: stopAIResponse,
    promptRequest: onPromptRequest
});
aiAssistView.appendTo('#aiAssistView');

function toolbarItemClicked(args: ToolbarItemClickedEventArgs) {
    if (args.item.iconCss === 'e-icons e-refresh') {
        aiAssistView.prompts = [];
        stopAIResponse();
    }
}

async function onPromptRequest(args: PromptRequestEventArgs): Promise<void> {
    if (!aiAssistView) return;
    abortController = new AbortController();
    let result = await getOpenAIModelAssistview(args, abortController);
    if (!result) {
        return;
    }
    aiAssistView.addPromptResponse(result.response);
}

function bannerContent(): string {
    return `<div class="banner-content">
                <div class="e-icons e-listen-icon"></div>
                <h3>Speech To Text</h3>
                <i>Click the below mic-button to convert your voice to text.</i>
            </div>`;
}

function stopAIResponse() {
    if (abortController) {
        abortController.abort();
    }
}

};