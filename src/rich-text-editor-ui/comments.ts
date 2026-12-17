import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, commentsExtension, alignmentExtension, backgroundColorExtension, clearFormatExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';

(window as any).default = (): void => {
    loadCultureFiles();
    const editor: RichTextEditorUI = new RichTextEditorUI({
        valueFormat: 'html',
        value: '<h3>Product launch</h3>' +
            '<p>The Comments feature allows users to add feedback to selected content in the Modern Rich Text Editor. Select text and click <strong>Add Comment</strong> in the toolbar to create a comment thread. Click <strong>View Comments</strong> to open the comments panel, where you can reply to, resolve, reopen, and filter comment threads.</p>' +
            '<p>Our Q4 launch will introduce a faster onboarding experience and a redesigned analytics dashboard. The release is planned for October 21.</p>' +
            '<h4>Launch goals</h4>' +
            '<ul>' +
            '<li>Reduce new-user setup time by 30%.</li>' +
            '<li>Help account owners identify adoption trends earlier.</li>' +
            '<li>Publish campaign materials one week before launch.</li>' +
            '</ul>' +
            '<h4>Review checklist</h4>' +
            '<p>Confirm the launch date, review the dashboard metrics, and add feedback where the copy, timeline, or deliverables need refinement.</p>' +
            '<h4>Next steps</h4>' +
            '<p>The product, design, and marketing teams should review the timeline and confirm their deliverables by Friday.</p>',
        commentSettings: { 
            user: { 
                id: 'alex-morgan', 
                name: 'Alex Morgan', 
                color: '#6750A4' 
            }, 
            documentId: 'comments-review' 
        },
        toolbarSettings: {
            items: [
                'AddComment', 'ViewComments', '|',
                'Bold', 'Italic', 'Underline', '|',
                'FontColor', 'BackgroundColor', '|',
                'Formats', 'Alignment', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                'Link', 'Image', 'Table', '|',
                'ClearFormat', '|',
                'Undo', 'Redo'
            ]
        },
        quickToolbarSettings: {
            text: [
                'AddComment', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|',
                'Formats', '|', 'Link', 'ClearFormat'
            ]
        },
        extensions: [
            basicExtension, commentsExtension, alignmentExtension, backgroundColorExtension,
            clearFormatExtension, fontColorExtension, imageExtension, tableExtension, checklistExtension
        ]
    });
    editor.appendTo('#editor');
};
