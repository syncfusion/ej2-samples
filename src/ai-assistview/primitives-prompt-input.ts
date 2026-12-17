import { loadCultureFiles } from '../common/culture-loader';
import { PromptInputPrimitive } from '@syncfusion/ej2-interactive-chat';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { CheckBox } from '@syncfusion/ej2-buttons';

(window as any).default = (): void => {
    loadCultureFiles();

    let SAMPLE_REPLY = 'Here is a short summary. APAC grew fastest this quarter, North America stayed on plan and LATAM ' +
        'fell short of its target. I can break it down by month or by product line if that helps.';

    let replyTimer = 0;
    let sampleCounter = 0;
    let contextCounter = 0;
    let prompt: any;

    function byId(id: string): any {
        return document.getElementById(id);
    }

    function addMessage(role: any, text: any, meta?: any) {
        let empty = byId('empty');
        if (empty) {
            empty.parentNode.removeChild(empty);
        }
        let thread = byId('thread');
        let message = document.createElement('div');
        message.className = 'demo-msg';
        message.setAttribute('data-role', role);
        message.textContent = text;
        if (meta) {
            let small = document.createElement('small');
            small.textContent = meta;
            message.appendChild(small);
        }
        thread.appendChild(message);
        thread.scrollTop = thread.scrollHeight;
        return message;
    }

    function toolbar() {
        return [
            { id: 'web', text: 'Search', iconCss: 'e-icons e-search', tooltip: 'Search the web', toggle: true },
            { id: 'code', text: 'Code', iconCss: 'e-icons e-code', tooltip: 'Run code', toggle: true }
        ];
    }

    function streamReply() {
        window.clearInterval(replyTimer);
        let words = SAMPLE_REPLY.split(' ');
        let message = addMessage('assistant', '');
        let shown = 0;
        prompt.status = 'Streaming';
        statusDropdown.value = 'Streaming';
        replyTimer = window.setInterval(function () {
            shown++;
            message.textContent = words.slice(0, shown).join(' ');
            byId('thread').scrollTop = byId('thread').scrollHeight;
            if (shown >= words.length) {
                window.clearInterval(replyTimer);
                prompt.status = 'Ready';
                statusDropdown.value = 'Ready';
            }
        }, 70);
    }

    prompt = new PromptInputPrimitive({
        placeholder: 'Ask about this quarter\'s numbers',
        allowAttachments: true,
        allowedTypes: 'image/*,.pdf,.xlsx,.csv',
        maxAttachments: 5,
        maxFileSize: 5242880,
        showCounter: true,
        maxLength: 400,
        toolbarItems: toolbar(),
        contextItems: [{ id: 'ctx0', kind: 'selection', label: 'Selection: B4:F12', value: 'B4:F12' }],
        headerTemplate: '<span class="demo-header">Replying in <b>#finance-ops</b></span>',
        footerTemplate: '<div class="demo-footer">The assistant can make mistakes. Check important numbers.</div>',
        beforeSend: function (args: any) {
            let names = args.payload.attachments.map(function (item: any) { return item.name; }).join(', ');
            addMessage('user', args.payload.text, names ? 'Attached: ' + names : '');
            prompt.status = 'Submitted';
            statusDropdown.value = 'Submitted';
            window.setTimeout(streamReply, 400);
        },
        beforeStop: function (args: any) {
            window.clearInterval(replyTimer);
            prompt.status = 'Ready';
            statusDropdown.value = 'Ready';
        },
        attachmentAdd: function (args: any) {
            args.attachment.status = 'Uploading';
            args.attachment.progress = 0;
            let id = args.attachment.id;
            let fail = failUploadCheckbox.checked;
            failUploadCheckbox.checked = false;
            let progress = 0;
            let ticker = window.setInterval(function () {
                progress += 20;
                if (!prompt.attachments.some(function (item: any) { return item.id === id; })) {
                    window.clearInterval(ticker);
                } else if (fail && progress >= 60) {
                    window.clearInterval(ticker);
                    prompt.updateAttachment(id, { status: 'Error', errorText: 'Upload failed (413)' });
                } else if (progress >= 100) {
                    window.clearInterval(ticker);
                    prompt.updateAttachment(id, { status: 'Ready', progress: 100 });
                } else {
                    prompt.updateAttachment(id, { status: 'Uploading', progress: progress });
                }
            }, 300);
        },
        toolbarItemClick: function (args: any) {
            prompt.toolbarItems = prompt.toolbarItems.map(function (item: any) {
                return item.id === args.item.id ?
                    { id: item.id, text: item.text, iconCss: item.iconCss, tooltip: item.tooltip, toggle: item.toggle, pressed: !item.pressed } : item;
            });
        }
    });
    prompt.appendTo('#prompt');

    let modeDropdown = new DropDownList({
        dataSource: ['Auto', 'Single', 'Multi'],
        value: 'Auto',
        change: function (args: any) { prompt.mode = args.value; }
    }, '#mode');
    let statusDropdown = new DropDownList({
        dataSource: ['Ready', 'Submitted', 'Streaming', 'Error'],
        value: 'Ready',
        change: function (args: any) { prompt.status = args.value; }
    }, '#status');

    function bindCheckBox(id: any, label: any, checked: any, apply: any) {
        return new CheckBox({
            label: label,
            checked: checked,
            change: function (args: any) { apply(args.checked); }
        }, '#' + id);
    }

    bindCheckBox('disabled', 'disabled', false, function (checked: any) { prompt.disabled = checked; });
    bindCheckBox('readonly', 'readonly', false, function (checked: any) { prompt.readonly = checked; });
    bindCheckBox('showCounter', 'showCounter', true, function (checked: any) { prompt.showCounter = checked; });
    bindCheckBox('showDropzone', 'showDropzone', false, function (checked: any) { prompt.showDropzone = checked; });
    bindCheckBox('showStop', 'showStop', true, function (checked: any) { prompt.showStop = checked; });
    bindCheckBox('submitOnEnter', 'submitOnEnter', true, function (checked: any) { prompt.submitOnEnter = checked; });
    bindCheckBox('allowDictation', 'allowDictation', true, function (checked: any) { prompt.allowDictation = checked; });
    bindCheckBox('enableRtl', 'enableRtl', false, function (checked: any) { prompt.enableRtl = checked; });
    let failUploadCheckbox = bindCheckBox('failUpload', 'fail the next upload', false, function () {});

    function bind(id: any, apply: any) {
        let element = byId(id);
        element.addEventListener('change', function () { apply(element.value, element.checked); });
    }

    bind('maxLength', function (value: any) { prompt.maxLength = parseInt(value, 10) || null; });
    bind('maxRows', function (value: any) { prompt.maxRows = parseInt(value, 10) || 8; });
    bind('disabled', function (value: any, checked: any) { prompt.disabled = checked; });
    bind('readonly', function (value: any, checked: any) { prompt.readonly = checked; });
    bind('showCounter', function (value: any, checked: any) { prompt.showCounter = checked; });
    bind('showDropzone', function (value: any, checked: any) { prompt.showDropzone = checked; });
    bind('showStop', function (value: any, checked: any) { prompt.showStop = checked; });
    bind('submitOnEnter', function (value: any, checked: any) { prompt.submitOnEnter = checked; });
    bind('allowDictation', function (value: any, checked: any) { prompt.allowDictation = checked; });
    bind('enableRtl', function (value: any, checked: any) { prompt.enableRtl = checked; });

    byId('addSamples').addEventListener('click', function () {
        sampleCounter++;
        prompt.addFiles([
            new File([new Uint8Array(48200)], 'q3-revenue-' + sampleCounter + '.xlsx', { type: 'application/vnd.ms-excel' }),
            new File([new Uint8Array(2400000)], 'board-deck-' + sampleCounter + '.pdf', { type: 'application/pdf' })
        ]);
    });
    byId('addContext').addEventListener('click', function () {
        contextCounter++;
        let item = { id: 'ctx' + contextCounter + '-' + Date.now(), kind: contextCounter % 2 ? 'sql' : 'url',
            label: contextCounter % 2 ? 'SELECT * FROM revenue' : 'analytics.example.com/q3', value: '' };
        prompt.contextItems = prompt.contextItems.concat([item]);
    });
    byId('setValue').addEventListener('click', function () {
        prompt.value = 'Summarize Q3 revenue by region.\nFlag anything above 10% variance.\nKeep it under 120 words.';
    });
    byId('clear').addEventListener('click', function () { prompt.clear(); });
    byId('focus').addEventListener('click', function () { prompt.focusInput(); });
};
