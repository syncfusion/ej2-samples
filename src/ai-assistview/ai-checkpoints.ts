import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let readme = 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.';
    let snapshots: { [key: string]: string } = {};
    let snapshotCount = 0;
    let checkpointsAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        layout: 'Full',
        showHeader: true,
        showCheckpoints: true,
        promptSuggestions: [
            'Rewrite the title, then add a features list',
            'Make the README friendlier'
        ],
        promptRequest: onPromptRequest,
        checkpointRestore: onCheckpointRestore,
        stopRespondingClick: stopAIResponse
    });
    checkpointsAIAssistView.appendTo('#aiAssistView');

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-redo"></div>' +
            '<h3>Checkpoints</h3>' +
            '<i>A restore point is saved before each README edit. Restore puts the document back.</i>' +
            '</div>';
    }

    function saveCheckpoint(label: string): string {
        snapshotCount += 1;
        let id = 'readme-' + snapshotCount;
        snapshots[id] = readme;
        (checkpointsAIAssistView as any).addCheckpoint(label, id);
        return id;
    }

    function applyEdit(change: string, text: string): string {
        let before = readme;
        let id = saveCheckpoint('Before: ' + change);
        readme = text;
        (checkpointsAIAssistView as any).addDiff({ path: 'README.md', before: before, after: readme });
        return id;
    }

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        let prompt = (args.prompt || '').toLowerCase();
        if (prompt.indexOf('title') !== -1 || prompt.indexOf('features') !== -1) {
            applyEdit('rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
            applyEdit('add a features list', readme + '\n\nFeatures\n- Nearby trail search\n- Shared route planning\n- Progress tracking');
        } else if (prompt.indexOf('friend') !== -1) {
            applyEdit('make the README friendlier', 'Welcome to Trailhop\n\nTrailhop is a friendly way to find hiking trails near you, plan routes with friends and track your progress.');
        }
        let result = await getOpenAIModelAssistview(args, abortController);
        if (result && result.response) {
            (checkpointsAIAssistView as any).addCheckpoint('Response ready');
            checkpointsAIAssistView.addPromptResponse(result.response, true);
        }
        checkpointsAIAssistView.promptSuggestions = [
            'Rewrite the title, then add a features list',
            'Make the README friendlier'
        ];
    }

    function onCheckpointRestore(args: any): void {
        if (!args || snapshots[args.checkpointId] === undefined) {
            if (args) {
                args.cancel = true;
            }
            return;
        }
        readme = snapshots[args.checkpointId];
    }

    function stopAIResponse(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
