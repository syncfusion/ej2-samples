import { loadCultureFiles } from '../common/culture-loader';
import { FormBuilder, AIAssistance, AIAssistantPromptRequestArgs } from '@syncfusion/ej2-form-builder';
import { getAIResponse } from '../common/ai-service';
import { fillPrompt, generatePrompt } from './prompt';

FormBuilder.Inject(AIAssistance);

const defaultSuggestions: string[] = [
    'Create an Employee Registration form',
    'Create an Event Registration form for a technical conference'
];

(window as any).default = (): void => {
    loadCultureFiles();

    let abortController: AbortController | null = null;
    let builder: FormBuilder;

    builder = new FormBuilder({
        schema: {
            "properties": {
            },
            "layout": [
            ],
            "settings": {
                "name": "Untitled Form",
                "width": "100%"
            }
        },
        locale: 'en-US',
        aiAssistantSettings: {
            enable: true,
            promptSuggestions: defaultSuggestions,
            stopRespondingClick: stopRespond
        },
        aiAssistantPromptRequest: onPromptRequest
    });
    builder.appendTo('#form-builder-control');

    async function onPromptRequest(args: AIAssistantPromptRequestArgs): Promise<void> {
        abortController = new AbortController();
        const prompt: string = args.source === 'build' ? generatePrompt : fillPrompt;
        args.prompt = `${args.prompt}\n\n${prompt}\n\nCurrent form schema: ${builder.getSchema()}`;

        let response: any = await getAIResponse(args, abortController);
        if (response === null) {
            return;
        }

        try {
            if (typeof response === 'string') {
                response = JSON.parse(response);
            }
        } catch (error) {
            console.error('The AI response was not valid JSON.', error);
            builder.addAIPromptResponse('The AI response was not valid JSON. Please try again.');
            return;
        }

        if (!response || typeof response !== 'object') {
            console.error('The AI response did not contain valid form data.', response);
            builder.addAIPromptResponse('The AI response could not be processed. Please try again.');
            return;
        }

        if (args.source === 'build') {
            builder.schema = response;
            builder.addAIPromptResponse('The form is updated.');
        } else {
            builder.setPreviewFormData(response);
            builder.addAIPromptResponse('The form is filled.');
        }
    }

    function stopRespond(): void {
        if (abortController) {
            abortController.abort();
        }
    }
};
