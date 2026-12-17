import { loadCultureFiles } from '../common/culture-loader';
import { RichTextEditorUI, basicExtension, alignmentExtension, imageExtension, audioExtension, videoExtension, sourceCodeExtension } from '@syncfusion/ej2-richtexteditor-ui';

(window as any).default = (): void => {
    loadCultureFiles();
    const hostUrl: string = 'https://services.syncfusion.com/js/production/';
    let insertMediaRTE: RichTextEditorUI = new RichTextEditorUI({
        valueFormat: 'html',
        value: '<p>Rich Text Editor allows inserting video and audio from online sources and the local computers where you want to insert a video and audio into your content.</p>' +
    '<p><b>Get started with Quick Toolbar to click on a video</b></p>' +
    '<p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected video.</p>' +
    '<p><video controls style="width: 30%;"><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Ocean-Waves.mp4" type="video/mp4" /></video></p>' +
    '<p><b>Get started with Quick Toolbar to click on an image</b></p>' +
    '<p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected image.</p>' +
    '<p><img src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Portrait.png" alt="RTE Portrait" style="width: 300px; height: 300px;" /></p>' +
    '<p><b>Get started with Quick Toolbar to click on an audio</b></p>' +
    '<p>Using the quick toolbar, users can replace, display, and delete the selected audio.</p>' +
    '<p><audio controls><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Audio.wav" type="audio/mp3" /></audio></p>',
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', '|',
                'Formats', 'Alignment', 'Quote', 'NumberFormatList', 'BulletFormatList', '|',
                'Link', 'Image', 'Audio', 'Video', '|',
                'SourceCode', 'Undo', 'Redo'
            ]
        },
        videoSettings: {
            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
            videoUrl: hostUrl + 'RichTextEditor/'
        },
        audioSettings: {
            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
            audioUrl: hostUrl + 'RichTextEditor/'
        },
        extensions: [
            basicExtension,
            alignmentExtension,
            imageExtension,
            audioExtension,
            videoExtension,
            sourceCodeExtension
        ]
    });
    insertMediaRTE.appendTo('#insertMedia');
};
