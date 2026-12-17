import { AIAssistView, PromptRequestEventArgs } from "@syncfusion/ej2-interactive-chat";
import { defaultSuggestions } from './promptResponseData';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { loadCultureFiles } from '../common/culture-loader';

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController;
    let planTimer: ReturnType<typeof setTimeout> | null = null;
    let agentAIAssistView = new AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        showPlanProgress: true,
        promptSuggestions: [
            'Plan a reply to the quoted answer',
            'Turn this quote into an action plan'
        ],
        promptRequest: onPromptRequest,
        planChanged: onPlanChanged,
        stopRespondingClick: stopAIResponse
    });
    agentAIAssistView.appendTo('#aiAssistView');

    function bannerContent(): string {
        return '<div class="banner-content">' +
            '<div class="e-icons e-list-unordered"></div>' +
            '<h3>Agent Plans</h3>' +
            '<i>Quote an answer, then approve, edit, or reject the plan before the agent works through it.</i>' +
            '</div>';
    }

    function onPlanChanged(args: any): void {
        if (!args || args.eventName !== 'planDecision' || !args.payload) {
            return;
        }
        if (args.payload.approved) {
            workThroughPlan(args.payload.planId, args.payload.items);
        } else {
            agentAIAssistView.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
        }
    }

    async function onPromptRequest(args: PromptRequestEventArgs) {
        abortController = new AbortController();
        clearPlanTimer();
        let quote = args.quote ? String(args.quote).trim() : '';
        let subject = quote || args.prompt;
        let planId = await (agentAIAssistView as any).proposePlan({
            title: quote ? 'Plan for the quoted reply' : 'Agent plan',
            items: [
                'Read the quoted answer',
                'Draft a focused reply',
                'Check the reply against the quote'
            ]
        });
        if (!planId) {
            let result = await getOpenAIModelAssistview(args, abortController);
            agentAIAssistView.addPromptResponse(result.response, true);
        }
        agentAIAssistView.promptSuggestions = defaultSuggestions;
        return subject;
    }

    function workThroughPlan(planId: any, items: any): void {
        clearPlanTimer();
        let steps = (items || []).map(function (item: any, index: number) {
            return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
        });
        let index = 0;
        function advance() {
            if (abortController && abortController.signal.aborted) {
                return;
            }
            if (index > 0) {
                (agentAIAssistView as any).updatePlanItem(planId, steps[index - 1].id, 'complete');
            }
            if (index >= steps.length) {
                agentAIAssistView.addPromptResponse(planSummary(steps));
                return;
            }
            (agentAIAssistView as any).updatePlanItem(planId, steps[index].id, 'in_progress');
            index += 1;
            planTimer = setTimeout(advance, 700);
        }
        advance();
    }

    function planSummary(steps: any[]): string {
        let list = steps.map(function (step: any) {
            return step.text;
        }).join('\n');
        return 'The approved plan is complete.\n' + list;
    }

    function stopAIResponse(): void {
        clearPlanTimer();
        if (abortController) {
            abortController.abort();
        }
    }

    function clearPlanTimer() {
        if (planTimer) {
            clearTimeout(planTimer);
            planTimer = null;
        }
    }
};
