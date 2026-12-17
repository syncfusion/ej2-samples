import { loadCultureFiles } from '../common/culture-loader';
import { Schedule, Day, Month, TimelineViews, Resize, DragAndDrop, Summary, ActionEventArgs, ViewsModel } from '@syncfusion/ej2-schedule';
import { createElement } from '@syncfusion/ej2-base';
import { Dialog } from '@syncfusion/ej2-popups';
import { NumericTextBox } from '@syncfusion/ej2-inputs';

Schedule.Inject(Day, Month, TimelineViews, Resize, DragAndDrop, Summary);

/**
 * Schedule multi-KPI summary sample
 */

interface Member {
    id: number;
    text: string;
    teamId: number;
    role: string;
    color: string;
}

interface SummaryCellArgs {
    mode: string;
    startTime: Date;
    endTime: Date;
    eventData?: Record<string, any>[];
    resourceData?: Record<string, any>;
    shownDates?: Date[];
}

interface CellMetrics {
    count: number;
    hours: number;
    revenue: number;
    capacity: number;
    utilization: number;
}

(window as any).default = (): void => {
    loadCultureFiles();
    const members: Member[] = [
        { id: 1, text: 'Amelia Watson', teamId: 1, role: 'Tech Lead', color: '#357cd2' },
        { id: 2, text: 'Daniel Carter', teamId: 1, role: 'Developer', color: '#5978ee' },
        { id: 3, text: 'Isla Turner', teamId: 2, role: 'UX Designer', color: '#df5286' },
        { id: 4, text: 'Leo Parker', teamId: 2, role: 'UI Designer', color: '#865fcf' },
        { id: 5, text: 'Oscar Reed', teamId: 3, role: 'Support Engineer', color: '#1aaa55' },
        { id: 6, text: 'Ruby Nash', teamId: 3, role: 'Success Manager', color: '#00bdae' },
        { id: 7, text: 'Ethan Scott', teamId: 1, role: 'Senior Developer', color: '#ea7a57' },
        { id: 8, text: 'Sophia Green', teamId: 2, role: 'Product    Designer', color: '#7fa900' },
        { id: 9, text: 'Liam Cooper', teamId: 3, role: 'Support     Specialist', color: '#8e24aa' },
        { id: 10, text: 'Mia Brooks', teamId: 1, role: 'QA Engineer', color: '#f57c00' }
    ];
    /* Billing rate per hour for each team, used to calculate the revenue KPI. */
    const hourlyRate: Record<number, number> = { 1: 120, 2: 95, 3: 60 };
    const subjects: Record<number, string[]> = {
        1: ['Sprint Planning', 'Feature Development', 'Code Review', 'Architecture Review', 'Release Readiness'],
        2: ['Design Sprint', 'Prototype Review', 'User Research', 'Design System Update', 'Usability Testing'],
        3: ['Customer Onboarding', 'Ticket Triage', 'Escalation Call', 'Product Training', 'Feedback Review']
    };
    /* The week always starts on Monday of the current week, so the sample shows live data. */
    const today: Date = new Date();
    const weekStart: Date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    /* Deterministic pseudo random generator keeps the layout stable between renders of the same day. */
    const seeded: (seed: number) => number = (seed: number): number => {
        const x: number = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    /* Generates appointments for every member for the full week, including the current day. */
    const buildAppointments: () => Record<string, any>[] = (): Record<string, any>[] => {
        const data: Record<string, any>[] = [];
        let id: number = 1;
        const daySeed: number = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
        members.forEach((member: Member) => {
            for (let day: number = 0; day < 31; day++) {
                const weekend: boolean = day > 4;
                const count: number = weekend ? (seeded(daySeed + member.id * 7 + day) > 0.7 ? 1 : 0)
                    : 2 + Math.floor(seeded(daySeed + member.id * 11 + day * 3) * 3);
                let cursor: number = 10 + Math.floor(seeded(daySeed + member.id + day) * 2);
                for (let i: number = 0; i < count; i++) {
                    const duration: number = 1 + Math.floor(seeded(daySeed + member.id * 5 + day * 13 + i) * 3) * 0.5 + (i % 2) * 0.5;
                    if (cursor + duration > 18) {
                        break;
                    }
                    const start: Date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    const pool: string[] = subjects[member.teamId];
                    data.push({
                        Id: id++,
                        Subject: pool[(member.id + day + i) % pool.length],
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        Revenue: Math.round(duration * hourlyRate[member.teamId]),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5 + Math.floor(seeded(daySeed + i + day) * 2) * 0.5;
                }
            }
        });
        return data;
    };
    const resources: Record<string, any>[] = [
        {
            field: 'MemberId', title: 'Member', name: 'Members', allowMultiple: false,
            dataSource: members, textField: 'text', idField: 'id', colorField: 'color'
        }
    ];
    /* Appointments are generated between 8 AM and 6 PM, so a working day has 10 hours of capacity. */
    const OFFICE_START_HOUR: number = 8;
    const OFFICE_END_HOUR: number = 18;
    const dayHours: number = OFFICE_END_HOUR - OFFICE_START_HOUR;
    /* Calculates the KPIs of a summary cell from the events inside its time range and resource scope. */
    const calculate: (args: SummaryCellArgs) => CellMetrics = (args: SummaryCellArgs): CellMetrics => {
        const rangeStart: number = args.startTime.getTime();
        const rangeEnd: number = args.endTime.getTime();
        let hours: number = 0;
        let revenue: number = 0;
        const list: Record<string, any>[] = args.eventData || [];
        list.forEach((item: Record<string, any>) => {
            const start: number = new Date(item.StartTime).getTime();
            const end: number = new Date(item.EndTime).getTime();
            const overlap: number = Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart)) / 3600000;
            hours += overlap;
            revenue += (overlap / ((end - start) / 3600000)) * (Number(item.Revenue) || 0);
        });
        /* Capacity: working hours of the cell range multiplied by the members covered by the cell. */
        const rangeHours: number = (rangeEnd - rangeStart) / 3600000;
        const days: number = args.shownDates ? args.shownDates.length : 1;
        const resource: Record<string, any> | undefined = args.resourceData;
        const headcount: number = resource ? 1 : members.length;
        const capacity: number = (rangeHours > dayHours ? days * dayHours : rangeHours * days) * headcount;
        return {
            count: list.length, hours: Math.round(hours * 10) / 10, revenue: Math.round(revenue * 100) / 100,
            capacity: capacity, utilization: capacity > 0 ? Math.min(100, Math.round((hours / capacity) * 100)) : 0
        };
    };

    /*
    * Ensures that an event remains within the visible working hours
    * and does not continue into another day.
    */
    const isWithinSchedulerHours: (eventData: Record<string, any>) => boolean = (eventData: Record<string, any>): boolean => {
        if (!eventData || !eventData.StartTime || !eventData.EndTime) {
            return false;
        }

        const start: Date = new Date(eventData.StartTime);
        const end: Date = new Date(eventData.EndTime);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            end <= start ||
            eventData.IsAllDay
        ) {
            return false;
        }

        const isSameDate: boolean =
            start.getFullYear() === end.getFullYear() &&
            start.getMonth() === end.getMonth() &&
            start.getDate() === end.getDate();

        if (!isSameDate) {
            return false;
        }

        const startBoundary: Date = new Date(
            start.getFullYear(),
            start.getMonth(),
            start.getDate(),
            OFFICE_START_HOUR,
            0,
            0,
            0
        );

        const endBoundary: Date = new Date(
            start.getFullYear(),
            start.getMonth(),
            start.getDate(),
            OFFICE_END_HOUR,
            0,
            0,
            0
        );

        return start >= startBoundary && end <= endBoundary;
    };
    const money: (value: number) => string = (value: number): string =>
        '$' + (value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value));
    const level: (percent: number) => string = (percent: number): string =>
        percent >= 70 ? 'high' : percent >= 35 ? 'medium' : percent > 0 ? 'low' : 'none';
    const text: (className: string, content: string) => HTMLElement = (className: string, content: string): HTMLElement =>
        createElement('span', { className: className, innerHTML: content });
    /* One KPI line: label on the left, value on the right. */
    const kpi: (label: string, value: string, className?: string) => HTMLElement =
        (label: string, value: string, className?: string): HTMLElement => {
            const line: HTMLElement = createElement('div', { className: 'summary-kpi' + (className ? ' ' + className : '') });
            line.appendChild(text('summary-kpi-label', label));
            line.appendChild(text('summary-kpi-value', value));
            return line;
        };
    /* ---------- Multi-KPI summary templates ---------- */
    /* The vertical Day view has narrow cells, so it uses a compact layout: values only, labelled by the summary headers. */
    const isCompact: () => boolean = (): boolean => scheduleObj.currentView === 'Day';
    /* Value with a small caption below it, used by the compact column cell. */
    const stat: (label: string, value: string) => HTMLElement = (label: string, value: string): HTMLElement => {
        const item: HTMLElement = createElement('div', { className: 'summary-stat' });
        item.appendChild(text('summary-kpi-value', value));
        item.appendChild(text('summary-kpi-label', label));
        return item;
    };
    /* Summary row cell: Events, Hours and Revenue of one day (Day) or one week (Timeline Week). */
    const rowTemplate: (args: SummaryCellArgs) => HTMLElement[] = (args: SummaryCellArgs): HTMLElement[] => {
        if (args.mode !== 'Refresh') { return []; }
        const m: CellMetrics = calculate(args);
        const compact: boolean = isCompact();
        const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-row-cell level-' + level(m.utilization) });
        wrapper.appendChild(compact ? text('summary-value', String(m.count)) : kpi('Events', String(m.count)));
        wrapper.appendChild(compact ? text('summary-value', m.hours + 'h') : kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(compact ? text('summary-value', money(m.revenue)) : kpi('Revenue', money(m.revenue)));
        return [wrapper];
    };
    /* Summary column cell: Tasks, Hours and Utilization of one resource row (Timeline Week) or one time slot (Day). */
    const columnTemplate: (args: SummaryCellArgs) => HTMLElement[] = (args: SummaryCellArgs): HTMLElement[] => {
        if (args.mode !== 'Refresh') { return []; }
        const m: CellMetrics = calculate(args);
        const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-column-cell level-' + level(m.utilization) });
        if (isCompact()) {
            wrapper.classList.add('summary-compact');
            wrapper.appendChild(stat('Tasks', String(m.count)));
            wrapper.appendChild(stat('Hours', m.hours + 'h'));
            wrapper.appendChild(stat('Util', m.utilization + '%'));
            return [wrapper];
        }
        wrapper.appendChild(kpi('Tasks', String(m.count)));
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(kpi('Util', m.utilization + '%', 'summary-util'));
        const bar: HTMLElement = createElement('div', { className: 'summary-bar' });
        bar.appendChild(createElement('div', { className: 'summary-bar-fill', styles: 'width:' + m.utilization + '%' }));
        wrapper.appendChild(bar);
        return [wrapper];
    };
    /* Grand total cell where the summary row and the summary column meet. */
    const totalTemplate: (args: SummaryCellArgs) => HTMLElement[] = (args: SummaryCellArgs): HTMLElement[] => {
        if (args.mode !== 'Refresh') { return []; }
        const m: CellMetrics = calculate(args);
        const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-total' });
        wrapper.appendChild(kpi('Events', String(m.count)));
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(kpi('Revenue', money(m.revenue)));
        return [wrapper];
    };
    /* In the compact layout the row label lists the KPIs one below the other, in the same order as the row cell values. */
    const rowLabelTemplate: () => HTMLElement[] = (): HTMLElement[] => {
        const label: HTMLElement = createElement('div', { className: 'summary-label' });
        ['Events', 'Hours', 'Revenue'].forEach((name: string) => { label.appendChild(text('summary-label-line', name)); });
        return [label];
    };
    const columnLabelTemplate: () => HTMLElement[] = (): HTMLElement[] => [
        createElement('div', { className: 'summary-label summary-label-column', innerHTML: 'Summary' })
    ];
    /* ---------- Resource header template ---------- */
    const resourceHeaderTemplate: (data: Record<string, any>) => HTMLElement[] = (data: Record<string, any>): HTMLElement[] => {
        const item: Record<string, any> = data.resourceData;
        const wrapper: HTMLElement = createElement('div', { className: 'summary-resource' });
        const name: string = String(item[data.resource.textField]);
        wrapper.appendChild(createElement('span', {
            className: 'summary-avatar', styles: 'background:' + item.color, innerHTML: name.charAt(0)
        }));
        const info: HTMLElement = createElement('span', { className: 'summary-resource-info' });
        info.appendChild(text('summary-resource-name', name));
        if (item.role) {
            info.appendChild(text('summary-resource-role', String(item.role)));
        }
        wrapper.appendChild(info);
        return [wrapper];
    };
    /* ---------- Views ---------- */
    const summaryRow: Record<string, any> = {
        enable: true, cellUnit: 'Week', template: rowTemplate,
        labelTemplate: rowLabelTemplate, totalTemplate: totalTemplate
    };
    const summaryColumn: Record<string, any> = {
        enable: true, template: columnTemplate, labelTemplate: columnLabelTemplate
    };
    const daySummaryColumn: Record<string, any> = {
        enable: true, cellUnit: 'MajorSlot', template: columnTemplate, labelTemplate: columnLabelTemplate
    };
    const timelineSummaryRow: Record<string, any> = {
        enable: true, cellUnit: 'Hour', template: rowTemplate,
        labelTemplate: rowLabelTemplate, totalTemplate: totalTemplate
    };
    const monthRowTemplate: (args: SummaryCellArgs) => HTMLElement[] = (args: SummaryCellArgs): HTMLElement[] => {
        if (args.mode !== 'Refresh') { return []; }
        const m: CellMetrics = calculate(args);
        const wrapper: HTMLElement = createElement('div', {
            className: 'summary-cell summary-row-cell summary-month-cell level-' + level(m.utilization)
        });
        wrapper.appendChild(text('summary-value', String(m.count + ' Tasks')));
        return [wrapper];
    };
    const monthTotalTemplate: (args: SummaryCellArgs) => HTMLElement[] = (args: SummaryCellArgs): HTMLElement[] => {
        if (args.mode !== 'Refresh') { return []; }
        const m: CellMetrics = calculate(args);
        const wrapper: HTMLElement = createElement('div', { className: 'summary-cell summary-total' });
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        return [wrapper];
    };
    const monthSummaryRow: Record<string, any> = {
        enable: true, template: monthRowTemplate, totalTemplate: monthTotalTemplate
    };
    const views: ViewsModel[] = [
        {
            option: 'Day',
            displayName: 'Day',
            timeScale: { enable: true, interval: 60, slotCount: 2 },
            summaryRow: summaryRow,
            summaryColumn: daySummaryColumn,
            group: { resources: ['Members'] }
        },
        {
            option: 'Month',
            displayName: 'Month',
            summaryRow: monthSummaryRow,
            summaryColumn: summaryColumn
        },
        {
            option: 'TimelineWeek',
            displayName: 'Timeline Week',
            resourceHeaderTemplate: resourceHeaderTemplate,
            timeScale: { enable: true, interval: 120, slotCount: 4 },
            summaryRow: timelineSummaryRow,
            summaryColumn: summaryColumn,
            group: { resources: ['Members'] }
        }
    ];
    let needsRefresh: boolean = true;
    /* Reusable validation dialog shown when an event is outside working hours. */
    const dialogHost: HTMLElement = createElement('div', {
        id: 'scheduler-hours-dialog'
    });

    document.body.appendChild(dialogHost);

    const schedulerHoursDialog: Dialog = new Dialog({
        header: 'Outside Working Hours',
        content: 'Events can only be scheduled within working hours',
        width: '420px',
        isModal: true,
        visible: false,
        showCloseIcon: true,
        closeOnEscape: true,
        target: document.body,
        buttons: [
            {
                click: (): void => {
                    schedulerHoursDialog.hide();
                },
                buttonModel: {
                    content: 'OK',
                    isPrimary: true
                }
            }
        ]
    });

    schedulerHoursDialog.appendTo(dialogHost);

    const showSchedulerHoursDialog: () => void = (): void => {
        if (!schedulerHoursDialog.visible) {
            schedulerHoursDialog.show();
        }
    };
    const scheduleObj: Schedule = new Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'summary-schedule',
        selectedDate: new Date(),
        currentView: 'TimelineWeek',
        firstDayOfWeek: 1,
        startHour: '08:00',
        endHour: '18:00',
        timeScale: { enable: true, interval: 120, slotCount: 1 },
        allowDragAndDrop: true,
        allowResizing: false,
        allowOverlap: false,
        rowAutoHeight: false,
        resources: resources,
        views: views,
        showQuickInfo: false,
        popupOpen: (args: Record<string, any>): void => {
            /* Custom editor field: the Revenue of the appointment is edited along with the other event fields. */
            if (args.type !== 'Editor' || args.element.querySelector('.e-revenue-container')) { return; }
            const row: HTMLElement = createElement('div', { className: 'custom-field-row e-revenue-container' });
            const formElement: HTMLElement = args.element.querySelector('.e-schedule-form');
            (formElement.firstChild as HTMLElement).insertBefore(
                row, (args.element.querySelector('.e-title-location-row') as HTMLElement).nextSibling
            );
            const container: HTMLElement = createElement('div', { className: 'custom-field-container' });
            const input: HTMLElement = createElement('input', { className: 'e-field', attrs: { name: 'Revenue' } });
            container.appendChild(input);
            row.appendChild(container);
            new NumericTextBox({
                value: args.data && args.data.Revenue ? Number(args.data.Revenue) : 0,
                min: 0, format: 'c0', floatLabelType: 'Always', placeholder: 'Revenue'
            }).appendTo(input);
            input.setAttribute('name', 'Revenue');
        },
        eventSettings: { dataSource: buildAppointments() },
        actionBegin: (args: ActionEventArgs): void => {
            if (
                args.requestType !== 'eventCreate' &&
                args.requestType !== 'eventChange'
            ) {
                return;
            }

            const changedEvents: Record<string, any>[] = Array.isArray(args.data) ? args.data : [args.data as Record<string, any>];

            for (let index: number = 0; index < changedEvents.length; index++) {
                if (!isWithinSchedulerHours(changedEvents[index])) {
                    args.cancel = true;
                    showSchedulerHoursDialog();
                    return;
                }
            }
        },
        dataBound: (): void => {
            /* refreshEvents triggers dataBound again, so it is called once per render (initial and after navigation). */
            if (needsRefresh) {
                needsRefresh = false;
                scheduleObj.refreshEvents();
            }
        },
        actionComplete: (args: ActionEventArgs): void => {
            /* Re-arm the single refresh so the summary is recalculated after a view switch or date navigation. */
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                needsRefresh = true;
            }
        }
    });
    scheduleObj.appendTo('#Schedule');
};
