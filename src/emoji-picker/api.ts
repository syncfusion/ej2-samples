import { loadCultureFiles } from '../common/culture-loader';
import { closest } from '@syncfusion/ej2-base';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import {
    EmojiPicker,
    EmojiPickerModel,
    EmojiSearchEventArgs,
    EmojiSelectEventArgs,
    EmojiPickerBeforeOpenCloseEventArgs
} from '@syncfusion/ej2-emoji-picker';

(window as any).default = (): void => {
    loadCultureFiles();
    const log: HTMLOListElement = document.getElementById('api-events') as HTMLOListElement;
    const selected: HTMLElement = document.getElementById('api-selection');
    const lifecycle: HTMLButtonElement = document.getElementById('api-lifecycle') as HTMLButtonElement;
    const state: EmojiPickerModel = {
        enableSearch: true,
        showRecent: true,
        disabled: false,
        enableRtl: false,
        enablePersistence: false,
        items: [],
        iconCss: 'e-icons e-emoji',
        popupWidth: 'auto',
        popupHeight: 'auto'
    };
    let picker: EmojiPicker;
    let destroyed: boolean = false;
    // Event logging
    function logEvent(name: string, description: string, detail?: string): void {
        const entry: HTMLLIElement = document.createElement('li');
        const eventName: HTMLElement = document.createElement('strong');
        const eventDescription: HTMLSpanElement = document.createElement('span');
        eventName.className = 'api-event-name';
        eventName.textContent = name;
        eventDescription.className = 'api-event-description';
        eventDescription.textContent = ' ' + description;
        entry.appendChild(eventName);
        entry.appendChild(eventDescription);
        if (detail) {
            const eventDetail: HTMLSpanElement = document.createElement('span');
            eventDetail.className = 'api-event-detail';
            eventDetail.textContent = ' — ' + detail;
            entry.appendChild(eventDetail);
        }
        entry.title = new Date().toLocaleTimeString();
        log.insertBefore(entry, log.firstChild);
        while (log.children.length > 20) {
            log.removeChild(log.lastElementChild);
        }
    }
    // Update picker properties
    function update(properties: Partial<EmojiPickerModel>): void {
        Object.assign(state, properties);
        if (!destroyed) {
            picker.setProperties(properties);
            picker.dataBind();
        }
    }
    // Create picker
    function createPicker(): void {
        destroyed = false;
        picker = new EmojiPicker({
            ...state,
            created: () => {
                logEvent('created', 'event is called');
            },
            beforeOpen: () => {
                logEvent('beforeOpen', 'event is called');
            },
            open: () => {
                logEvent('open', 'event is called');
            },
            search: (args: EmojiSearchEventArgs) => {
                logEvent(
                    'search',
                    'event is called',
                    '"' + args.query + '", ' + args.items.length + ' results'
                );
            },
            select: (args: EmojiSelectEventArgs) => {
                selected.textContent = args.item.value + ' ' + args.item.name;
                logEvent(
                    'select',
                    'event is called',
                    args.item.value + ', ' + args.item.name + ', source: ' + args.source
                );
            },
            beforeClose: (args: EmojiPickerBeforeOpenCloseEventArgs) => {
                const target: EventTarget = args.event && args.event.target;
                args.cancel = target instanceof Element &&
                    !!closest(target, '.api-sidebar');
                logEvent('beforeClose', 'event is called');
            },
            close: () => {
                logEvent('close', 'event is called');
            },
            destroyed: () => {
                logEvent('destroyed', 'event is called');
            }
        }, '#api-picker');
    }
    createPicker();
    // Native checkbox property controls
    const checkboxProperties: string[] = [
        'enableSearch',
        'showRecent',
        'disabled',
        'enableRtl',
        'enablePersistence'
    ];

    checkboxProperties.forEach((property: string) => {
        const control: HTMLInputElement = document.getElementById(
            'api-' + property
        ) as HTMLInputElement;
        control.checked = (state as any)[property];
        control.addEventListener('change', () => {
            const properties: { [key: string]: boolean } = {};
            properties[property] = control.checked;
            update(properties as Partial<EmojiPickerModel>);
        });
    });
    // Picker icon
    new DropDownList({
        cssClass: 'emoji-api-options',
        dataSource: ['Smile', 'Heart', 'Star'],
        value: 'Smile',
        change: (args: { value: string }) => {
            update({
                iconCss: args.value === 'Heart' ? 'e-icons e-api-heart' :
                    args.value === 'Star' ? 'e-icons e-api-star' :
                        'e-icons e-emoji'
            });
        }
    }, '#api-icon');
    // Popup width
    new NumericTextBox({
        min: 240,
        max: 480,
        format: 'n0',
        decimals: 0,
        validateDecimalOnType: true,
        placeholder: 'auto',
        showClearButton: true,
        change: (args: { value: number }) => {
            update({
                popupWidth: args.value == null ? 'auto' : args.value + 'px'
            });
        }
    }, '#api-popupWidth');
    // Popup height
    new NumericTextBox({
        min: 200,
        max: 400,
        format: 'n0',
        decimals: 0,
        validateDecimalOnType: true,
        placeholder: 'auto',
        showClearButton: true,
        change: (args: { value: number }) => {
            update({
                popupHeight: args.value == null ? 'auto' : args.value + 'px'
            });
        }
    }, '#api-popupHeight');
    // Picker methods
    ['show', 'hide', 'toggle', 'focusIn'].forEach((method: string) => {
        document.getElementById('api-' + method).onclick = () => {
            if (destroyed) {
                return;
            }
            logEvent(method, 'action is called');
            switch (method) {
            case 'show':
                picker.show();
                break;
            case 'hide':
                picker.hide();
                break;
            case 'toggle':
                picker.toggle();
                break;
            case 'focusIn':
                picker.focusIn();
                break;
            }
            logEvent(method, 'action is completed');
        };
    });
    // Destroy and recreate
    lifecycle.onclick = () => {
        if (destroyed) {
            createPicker();
            lifecycle.textContent = 'Destroy';
            logEvent('create', 'action is completed');
        } else {
            logEvent('destroy', 'action is called');
            picker.destroy();
            destroyed = true;
            lifecycle.textContent = 'Re-create';
            logEvent('destroy', 'action is completed');
        }
        ['show', 'hide', 'toggle', 'focusIn'].forEach((method: string) => {
            (document.getElementById('api-' + method) as HTMLButtonElement).disabled = destroyed;
        });
    };
    document.getElementById('api-clear').onclick = () => {
        log.textContent = '';
    };
};