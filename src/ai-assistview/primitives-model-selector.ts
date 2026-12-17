import { loadCultureFiles } from '../common/culture-loader';
import { ModelSelectorPrimitive } from '@syncfusion/ej2-interactive-chat';

(window as any).default = (): void => {
    loadCultureFiles();

    let selector = new ModelSelectorPrimitive({
        models: [
            { id: 'claude-opus', name: 'Claude Opus', provider: 'anthropic', info: 'Most capable for complex work',
                thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
            { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'anthropic', info: 'Balanced quality and speed',
                thinkingLevels: ['Low', 'High'] },
            { id: 'claude-haiku', name: 'Claude Haiku', provider: 'anthropic', info: 'Fastest for everyday tasks' }
        ],
        providers: [{ id: 'anthropic', name: 'Anthropic' }],
        value: 'claude-sonnet',
        thinking: 'High'
    });
    selector.appendTo('#model');

    document.getElementById('send').onclick = function () {
        let prompt = document.getElementById('prompt') as HTMLTextAreaElement;
        prompt.value = '';
    };
};
