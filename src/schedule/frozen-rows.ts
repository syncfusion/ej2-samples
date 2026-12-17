import { loadCultureFiles } from '../common/culture-loader';
import { createElement } from '@syncfusion/ej2-base';
import { Toast } from '@syncfusion/ej2-notifications';
import {
    Schedule, TimelineViews, Resize, DragAndDrop, FixedRows,
    ResourceDetails, ResourcesModel, ViewsModel
} from '@syncfusion/ej2-schedule';

/**
 * Frozen (pinned) resource rows sample
 */
Schedule.Inject(TimelineViews, Resize, DragAndDrop, FixedRows);

// tslint:disable-next-line:max-func-body-length
(window as any).default = (): void => {
    loadCultureFiles();

    interface Member {
        id: number;
        text: string;
        designation: string;
        color: string;
        fixed: boolean;
    }

    /* 20 realistic team members.  Managers and leads default to pinned. */
    const members: Member[] = [
        { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
        { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
        { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
        { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
        { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
        { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
        { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
        { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
        { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
        { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
        { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
        { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
        { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
        { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
        { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
        { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
        { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
        { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
        { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
        { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
    ];

    /* Monday of the current week — the sample always shows live data. */
    const weekStart: Date = ((): Date => {
        const t: Date = new Date();
        return new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 6) % 7));
    })();

    /* ---------- Appointments ---------- */

    interface Block {
        subject: string;
        roles: string[];
    }

    const primaryBlocks: Block[] = [
        { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
        { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
        { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
        { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
        { subject: 'UX Design Sprint', roles: ['UX Designer'] },
        { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
        { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
        { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
        { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
        { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
        { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Performance Tuning', roles: ['Senior Developer', 'QA Engineer'] },
        { subject: 'Research Spike', roles: ['Developer'] },
        { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
        { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
        { subject: 'Security Audit & Compliance', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
        { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] },
        { subject: 'Tech Debt Analysis', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'User Story Mapping', roles: ['Product Manager', 'Scrum Master', 'Business Analyst'] },
        { subject: 'API Gateway Migration', roles: ['Senior Developer', 'DevOps Engineer'] },
        { subject: 'Accessibility Audit', roles: ['UX Designer', 'QA Engineer'] },
        { subject: 'Database Optimization', roles: ['Senior Developer', 'Developer', 'QA Engineer'] }
    ];

    const dayPatterns: number[][] = [
        [4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5],
        [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]
    ];

    const buildAppointments = (): Record<string, unknown>[] => {
        const appointments: Record<string, unknown>[] = [];
        let id: number = 1;

        members.forEach((member: Member): void => {
            for (let day: number = 0; day < 5; day++) {
                const dayDate: Date = new Date(weekStart);
                dayDate.setDate(weekStart.getDate() + day);

                /* Different pattern for each member-day combination. */
                const patternIdx: number = (member.id * 7 + day * 13) % dayPatterns.length;
                const pattern: number[] = dayPatterns[patternIdx];

                /* Rotating subject pool matched to the designation. */
                const pool: Block[] = primaryBlocks.filter((b: Block): boolean =>
                    b.roles.indexOf(member.designation) !== -1);

                let cursor: number = 9;
                pattern.forEach((duration: number, slot: number): void => {
                    const block: Block = pool.length > 0
                        ? pool[(member.id * 3 + day * 5 + slot * 7) % pool.length]
                        : { subject: 'Focus Time', roles: [] };
                    const start: Date = new Date(dayDate);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    appointments.push({
                        Id: id++,
                        Subject: block.subject,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 60 * 60 * 1000),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5;
                });
            }
        });
        return appointments;
    };

    /* ---------- Resources ---------- */

    const resourceModel = (): ResourcesModel[] => [{
        field: 'MemberId',
        title: 'Team Member',
        name: 'Members',
        allowMultiple: false,
        dataSource: members,
        textField: 'text',
        idField: 'id',
        colorField: 'color',
        fixedField: 'fixed'
    }];

    /* ---------- Resource header template (function template) ---------- */

    const resourceHeaderTemplate = (data: ResourceDetails): HTMLElement[] => {
        const member: Member = data.resourceData as unknown as Member;
        const isFixed: boolean = !!data.isFixed;
        const wrapper: HTMLElement = createElement('div', { className: 'member-header' });

        /* Fav star */
        const star: HTMLElement = createElement('span', {
            className: 'member-fav' + (isFixed ? ' pinned' : ''),
            innerHTML: isFixed ? '\u2605' : '\u2606',
            attrs: { 'title': isFixed ? 'Click to unpin' : 'Click to pin', 'role': 'button', 'tabindex': '0' }
        });
        /* Common activation for mouse and keyboard. */
        const onStarActivate = (e: Event): void => {
            e.stopPropagation();
            e.preventDefault();
            if (isFixed && data.unpin) {
                data.unpin();
            } else if (!isFixed && data.pin) {
                data.pin();
            }
        };
        star.onclick = onStarActivate;
        star.onkeydown = (e: KeyboardEvent): void => {
            if (e.key === 'Enter' || e.key === ' ') {
                onStarActivate(e);
            }
        };
        wrapper.appendChild(star);

        /* Avatar */
        wrapper.appendChild(createElement('div', {
            className: 'member-avatar',
            styles: 'background:' + member.color,
            innerHTML: member.text.charAt(0)
        }));

        /* Name + designation */
        const info: HTMLElement = createElement('div', { className: 'member-info' });
        info.appendChild(createElement('span', { className: 'member-name', innerHTML: member.text }));
        info.appendChild(createElement('span', { className: 'member-designation', innerHTML: member.designation }));
        wrapper.appendChild(info);

        return [wrapper];
    };

    /* ---------- Frozen rows config (shared between views) ---------- */

    const fixedRowsCfg: ViewsModel['group']['fixedRows'] = {
        enable: true,
        showSeparator: true
    };

    /* ---------- Schedule ---------- */

    /* Toast reference (declared first, initialised after Schedule render). */
    let pinLimitToast: Toast;

    const scheduleObj: Schedule = new Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'frozen-rows-schedule',
        selectedDate: new Date(weekStart),
        currentView: 'TimelineWeek',
        rowAutoHeight: false,
        allowDragAndDrop: true,
        allowResizing: true,
        group: {
            resources: ['Members'],
            fixedRows: fixedRowsCfg
        },
        views: [
            'TimelineDay',
            'TimelineWeek'
        ],
        resourceHeaderTemplate: resourceHeaderTemplate,
        resources: resourceModel(),
        eventSettings: { dataSource: buildAppointments() },
        actionBegin: (args: Record<string, unknown>): void => {
            if (args.requestType === 'resourceFix') {
                const fixedCount: number = scheduleObj.fixedRowsModule ?
                    scheduleObj.fixedRowsModule.getFixedResources().length : 0;
                if (fixedCount >= 3) {
                    args.cancel = true;
                    pinLimitToast.show({
                        title: 'Resource limit reached',
                        content: 'Maximum of 3 resources can be pinned.'
                    });
                }
            }
        }
    });
    scheduleObj.appendTo('#Schedule');

    /* Toast shown when the pin limit is reached. */
    pinLimitToast = new Toast({
        cssClass: 'e-toast-warning',
        position: { X: 'Right', Y: 'Top' },
        newestOnTop: true,
        showCloseButton: true,
        timeOut: 3000,
        target: '.frozen-rows-schedule'
    });
    pinLimitToast.appendTo('#fixed-row-limit-toast');
};