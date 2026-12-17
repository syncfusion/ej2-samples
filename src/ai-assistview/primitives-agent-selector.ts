import { loadCultureFiles } from '../common/culture-loader';
import { AgentSelectorPrimitive, ModelSelectorPrimitive } from '@syncfusion/ej2-interactive-chat';

(window as any).default = (): void => {
    loadCultureFiles();

    let agents = new AgentSelectorPrimitive({
        agents: [
            { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
            { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus',
                capabilities: ['Web search', 'Files', 'Charts'] },
            { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy',
                availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
        ],
        value: 'general'
    });
    agents.appendTo('#agent');

    new ModelSelectorPrimitive({
        models: [{ id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced' }, { id: 'opus', name: 'Claude Opus', info: 'Most capable' }],
        value: 'sonnet'
    }).appendTo('#model');

    document.getElementById('send').onclick = function () {
        let prompt = document.getElementById('prompt') as HTMLTextAreaElement;
        prompt.value = '';
    };
};
