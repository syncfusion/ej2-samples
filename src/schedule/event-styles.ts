import { loadCultureFiles } from '../common/culture-loader';
import { Schedule, TimelineViews, TimelineMonth, Resize, DragAndDrop, EventRenderedArgs } from '@syncfusion/ej2-schedule';
import { DropDownList, ChangeEventArgs } from '@syncfusion/ej2-dropdowns';

Schedule.Inject(TimelineViews, TimelineMonth, Resize, DragAndDrop);

/** Available event styles. */
const STYLES: string[] = [
    'filled', 'bordered', 'traced', 'outlined', 'tonal',
    'indented', 'rounded', 'line', 'dashed'
];

/** Resource rows. */
interface ResourceRow {
    id: number;
    name: string;
    EventColor: string;
    StyleColor: string;
}

const resources: ResourceRow[] = [
    { id: 1, name: 'Angelo', EventColor: '#f44336', StyleColor: 'red' },
    { id: 2, name: 'Celia', EventColor: '#2196F3', StyleColor: 'blue' },
    { id: 3, name: 'Dan', EventColor: '#4CAF50', StyleColor: 'green' },
    { id: 4, name: 'Emilia', EventColor: '#FF9800', StyleColor: 'orange' },
    { id: 5, name: 'Gloria', EventColor: '#9C27B0', StyleColor: 'purple' },
    { id: 6, name: 'Hitesh', EventColor: '#009688', StyleColor: 'teal' }
];

const today: Date = new Date();
const at: (h: number, m?: number) => Date = (h: number, m: number = 0): Date =>
    new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m);

const events: Object[] = [
    { Id: 1, Subject: 'Kick-off', StartTime: at(8), EndTime: at(10), ResourceId: 1 },
    { Id: 2, Subject: 'Design review', StartTime: at(11), EndTime: at(13), ResourceId: 1 },
    { Id: 3, Subject: 'Sprint planning', StartTime: at(9), EndTime: at(11, 30), ResourceId: 2 },
    { Id: 4, Subject: 'Client call', StartTime: at(13), EndTime: at(14, 30), ResourceId: 2 },
    { Id: 5, Subject: 'Workshop', StartTime: at(8, 30), EndTime: at(12), ResourceId: 3 },
    { Id: 6, Subject: 'Retro', StartTime: at(14), EndTime: at(16), ResourceId: 3 },
    { Id: 7, Subject: 'Onboarding', StartTime: at(10), EndTime: at(12), ResourceId: 4 },
    { Id: 8, Subject: 'QA session', StartTime: at(13), EndTime: at(15), ResourceId: 4 },
    { Id: 9, Subject: 'Support', StartTime: at(9), EndTime: at(12), ResourceId: 5 },
    { Id: 10, Subject: 'Release prep', StartTime: at(15), EndTime: at(17), ResourceId: 5 },
    { Id: 11, Subject: 'Demo', StartTime: at(10, 30), EndTime: at(12), ResourceId: 6 },
    { Id: 12, Subject: 'Planning', StartTime: at(14), EndTime: at(16, 30), ResourceId: 6 }
];

/**
 * Schedule event styles sample
 */

(window as any).default = (): void => {
    loadCultureFiles();

    // Scheduler-level options (one style for all events)
    let eventStyle: string = 'bordered';

    let scheduleObj: Schedule = new Schedule({
        height: '650px',
        cssClass: 'event-style',
        width: '100%',
        selectedDate: new Date(),
        currentView: 'TimelineDay',
        views: ['TimelineDay', 'TimelineWeek'],
        startHour: '07:00',
        endHour: '19:00',
        timeScale: { enable: true, interval: 60, slotCount: 2 },
        eventSettings: {
            dataSource: events,
            fields: {
                id: 'Id', subject: { name: 'Subject' },
                startTime: { name: 'StartTime' }, endTime: { name: 'EndTime' }
            }
        },
        group: { resources: ['Resources'] },
        resources: [{
            field: 'ResourceId', title: 'Resource', name: 'Resources',
            dataSource: resources, textField: 'name', idField: 'id', colorField: 'EventColor'
        }],
        eventRendered: (args: EventRenderedArgs): void => {
            const ev: Record<string, any> = args.data as Record<string, any>;
            const res: ResourceRow | undefined = resources.find((r: ResourceRow) => r.id === ev.ResourceId);
            const color: string = (res?.StyleColor ?? 'blue') as string;

            args.element.className = args.element.className
                .split(' ')
                .filter((c: string) => !c.startsWith('ev-style-') && !c.startsWith('ev-color-'))
                .join(' ');
            args.element.classList.add('ev-style-' + eventStyle, 'ev-color-' + color);

            // Provides a 2px visual gap between adjacent timeline appointments.
            const appointmentWidth: number = parseFloat(args.element.style.width);
            if (!isNaN(appointmentWidth) && appointmentWidth > 2) {
                args.element.style.width = (appointmentWidth - 2) + 'px';
            }
        }
    });
    scheduleObj.appendTo('#Schedule');

    new DropDownList({
        dataSource: STYLES.map((v: string) => ({ text: v.charAt(0).toUpperCase() + v.slice(1), value: v })),
        fields: { text: 'text', value: 'value' },
        value: eventStyle,
        width: 150,
        change: (e: ChangeEventArgs): void => {
            eventStyle = e.value as string;
            scheduleObj.refreshEvents();
        }
    }).appendTo('#style-picker');
};