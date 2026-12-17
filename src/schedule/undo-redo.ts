import { loadCultureFiles } from '../common/culture-loader';
import { Schedule, Day, Week, TimelineViews, TimelineMonth, Resize, DragAndDrop, UndoRedo, EventRenderedArgs, ActionEventArgs } from '@syncfusion/ej2-schedule';
import { extend } from '@syncfusion/ej2-base';

Schedule.Inject(Day, Week, TimelineViews, TimelineMonth, Resize, DragAndDrop, UndoRedo);

/**
 * Schedule Undo / Redo sample
 */

(window as any).default = (): void => {
    loadCultureFiles();
    const getWeekMonday: () => Date = (): Date => {
        const today: Date = new Date();
        const day: number = today.getDay();
        const monday: Date = new Date(today);
        monday.setDate(today.getDate() + (day === 0 ? -6 : 1 - day));
        monday.setHours(0, 0, 0, 0);
        return monday;
    };
    const baseDate: Date = getWeekMonday();
    const getDate: (dayOffset: number, hour: number, minute: number) => Date = (dayOffset: number, hour: number, minute: number): Date => {
        const date: Date = new Date(baseDate);
        date.setDate(baseDate.getDate() + dayOffset);
        date.setHours(hour, minute, 0, 0);
        return date;
    };

    const teamTaskData: Record<string, any>[] = [
        { Id: 1, Subject: 'Sprint Planning Meeting', StartTime: getDate(0, 9, 0), EndTime: getDate(0, 10, 30), CategoryColor: '#1aaa55', Description: 'Plan sprint backlog and assign sprint goals to the dev team.' },
        { Id: 2, Subject: 'Architecture & Code Review', StartTime: getDate(0, 11, 30), EndTime: getDate(0, 13, 0), CategoryColor: '#357cd2', Description: 'Review pull requests and discuss module decoupling strategy.' },
        { Id: 3, Subject: 'Customer Discussion - Enterprise Sync', StartTime: getDate(1, 10, 0), EndTime: getDate(1, 11, 30), CategoryColor: '#7fa900', Description: 'Present upcoming calendar synchronization milestones.' },
        { Id: 4, Subject: 'Release Validation & Testing', StartTime: getDate(1, 13, 30), EndTime: getDate(1, 15, 0), CategoryColor: '#ea7a57', Description: 'Validate release candidate build against regression suites.' },
        { Id: 5, Subject: 'UI/UX Design Alignment', StartTime: getDate(2, 9, 30), EndTime: getDate(2, 11, 0), CategoryColor: '#00bdae', Description: 'Align on toolbar styling and history manager feedback.' },
        { Id: 6, Subject: 'Tech Stack Synchronization', StartTime: getDate(2, 11, 30), EndTime: getDate(2, 13, 0), CategoryColor: '#f57f17', Description: 'Review dependency updates and pipeline optimizations.' },
        { Id: 7, Subject: 'Database Migration Strategy', StartTime: getDate(4, 10, 0), EndTime: getDate(4, 12, 0), CategoryColor: '#8e24aa', Description: 'Review schema migration scripts for customer deployment.' },
        { Id: 8, Subject: 'Product Roadmap Discussion', StartTime: getDate(5, 11, 0), EndTime: getDate(5, 12, 30), CategoryColor: '#357cd2', Description: 'Review upcoming quarterly goals and deliverables.' }
    ];

    const undoCountEl: HTMLElement = document.getElementById('undoCount');
    const redoCountEl: HTMLElement = document.getElementById('redoCount');
    const undoBtn: HTMLButtonElement = document.getElementById('undoBtn') as HTMLButtonElement;
    const redoBtn: HTMLButtonElement = document.getElementById('redoBtn') as HTMLButtonElement;
    const clearBtn: HTMLButtonElement = document.getElementById('clearBtn') as HTMLButtonElement;

    const updateToolbarState: () => void = (): void => {
        if (!scheduleObj) {
            return;
        }
        const history: Record<string, any> = scheduleObj.getUndoRedoHistory() as Record<string, any>;
        const undoLength: number = history && history.undoStack ? history.undoStack.length : 0;
        const redoLength: number = history && history.redoStack ? history.redoStack.length : 0;
        undoCountEl.textContent = undoLength.toString();
        redoCountEl.textContent = redoLength.toString();
        undoBtn.disabled = undoLength === 0;
        redoBtn.disabled = redoLength === 0;
        clearBtn.disabled = undoLength === 0 && redoLength === 0;
    };

    const scheduleObj: Schedule = new Schedule({
        width: '100%',
        height: '650px',
        selectedDate: baseDate,
        currentView: 'Week',
        views: ['Day', 'Week', 'TimelineWeek', 'TimelineMonth'],
        undoRedoSettings: {
            enable: true,
            historyLimit: 50
        },
        eventSettings: {
            dataSource: extend([], teamTaskData, null, true) as Record<string, any>[]
        },
        eventRendered: (args: EventRenderedArgs): void => {
            if (args.data && args.data.CategoryColor) {
                args.element.style.backgroundColor = args.data.CategoryColor as string;
            }
        },
        actionComplete: (args: ActionEventArgs): void => {
            if (['eventCreated', 'eventChanged', 'eventRemoved', 'undoAction', 'redoAction'].indexOf(args.requestType) > -1) {
                updateToolbarState();
            }
        }
    });
    scheduleObj.appendTo('#Schedule');

    document.getElementById('undoBtn').onclick = (): void => { scheduleObj.undo(); };
    document.getElementById('redoBtn').onclick = (): void => { scheduleObj.redo(); };
    document.getElementById('clearBtn').onclick = (): void => {
        scheduleObj.clearUndoRedoHistory();
        updateToolbarState();
    };

    updateToolbarState();
};
