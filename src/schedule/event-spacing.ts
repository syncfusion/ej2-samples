import { loadCultureFiles } from '../common/culture-loader';
import { Slider, ChangeEventArgs as SliderChangeEventArgs } from '@syncfusion/ej2-inputs';
import {
    Schedule, Day, TimelineViews, Resize, DragAndDrop
} from '@syncfusion/ej2-schedule';

/**
 * Schedule event spacing sample
 */
Schedule.Inject(Day, TimelineViews, Resize, DragAndDrop);

// tslint:disable-next-line:max-func-body-length
(window as any).default = (): void => {
    loadCultureFiles();
    // Approved Scheduler sample colors
    const resourceColors: string[] = [
        '#1aaa55', '#357cd2', '#7fa900', '#ea7a57', '#00bdae', '#f57f17'
    ];
    const resourceNames: string[] = ['Nancy', 'Steven', 'Janet', 'Andrew', 'Michael', 'Robert'];

    // Resource data source
    const resourceDataSource: Record<string, any>[] = resourceNames.map((name: string, index: number) => ({
        Text: name, Id: index + 1, Color: resourceColors[index]
    }));

    // Intentionally overlapping appointment time slots to demonstrate spacing.
    // All three slots overlap one another — no slot is isolated.
    const overlappingSlots: Record<string, any>[] = [
        { startH: 9, startM: 0, endH: 12, endM: 0 },
        { startH: 10, startM: 0, endH: 13, endM: 0 },
        { startH: 11, startM: 30, endH: 15, endM: 0 }
    ];

    // Realistic business-use-case subjects (reused from Scheduler samples)
    const appointmentSubjects: string[] = [
        'Planning Meeting', 'Design Review', 'Sprint Standup', 'Project Kickoff',
        'Code Review', 'Team Sync', 'Client Meeting', 'QA Testing',
        'Documentation Sprint', 'Lunch & Learn', 'Architecture Discussion', 'Retrospective'
    ];

    // Calculate the start of the current week (Monday)
    const today: Date = new Date();
    const dayOfWeek: number = today.getDay();
    const mondayOffset: number = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const weekStart: Date = new Date(today);
    weekStart.setDate(today.getDate() + mondayOffset);

    // Generate overlapping appointments for all 7 days of the current week
    const eventData: Record<string, any>[] = [];
    let id: number = 1;

    for (let day: number = 0; day < 7; day++) {
        const currentDate: Date = new Date(weekStart);
        currentDate.setDate(currentDate.getDate() + day);

        for (let rIdx: number = 0; rIdx < resourceNames.length; rIdx++) {
            for (let a: number = 0; a < overlappingSlots.length; a++) {
                const slot: Record<string, any> = overlappingSlots[a];
                const startTime: Date = new Date(currentDate);
                startTime.setHours(slot.startH, slot.startM, 0, 0);
                const endTime: Date = new Date(currentDate);
                endTime.setHours(slot.endH, slot.endM, 0, 0);

                eventData.push({
                    Id: id,
                    Subject: appointmentSubjects[(rIdx * 3 + a) % appointmentSubjects.length],
                    StartTime: startTime,
                    EndTime: endTime,
                    AttendeeId: rIdx + 1
                });
                id++;
            }
        }
    }

    const scheduleObj: Schedule = new Schedule({
        width: '100%',
        height: '650px',
        selectedDate: today,
        currentView: 'TimelineWeek',
        rowAutoHeight: true,
        views: [
            { option: 'Day', group: { resources: ['Attendees'] } },
            { option: 'TimelineDay', group: { resources: ['Attendees'] } },
            { option: 'TimelineWeek', group: { resources: ['Attendees'] } }
        ],
        resources: [{
            field: 'AttendeeId', title: 'Attendee', name: 'Attendees',
            dataSource: resourceDataSource,
            textField: 'Text', idField: 'Id', colorField: 'Color'
        }],
        eventSettings: { dataSource: eventData },
        eventSpacing: { gap: 4, leadingSpace: 4, trailingSpace: 4 }
    });
    scheduleObj.appendTo('#Schedule');

    // Initialize sliders after schedule is rendered
    const sliderConfigs: Array<{ id: string; prop: keyof typeof scheduleObj.eventSpacing }> = [
        { id: 'gap-slider', prop: 'gap' },
        { id: 'lead-slider', prop: 'leadingSpace' },
        { id: 'trail-slider', prop: 'trailingSpace' }
    ];

    for (const config of sliderConfigs) {
        const slider: Slider = new Slider({
            min: 0,
            max: 10,
            step: 2,
            value: 4,
            type: 'MinRange',
            tooltip: {
                placement: 'Before',
                isVisible: true,
                showOn: 'Hover'
            },
            change: (args: SliderChangeEventArgs) => {
                scheduleObj.eventSpacing[config.prop] = args.value as number;
                scheduleObj.dataBind();
            }
        });
        slider.appendTo(document.getElementById(config.id) as HTMLElement);
    }
};
