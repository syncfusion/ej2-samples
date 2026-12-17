import { loadCultureFiles } from '../common/culture-loader';
/**
 * ListBox Virtualization Sample
 */
import { ListBox, VirtualScroll } from '@syncfusion/ej2-dropdowns';

ListBox.Inject(VirtualScroll);

let records: { [key: string]: Object }[] = [];

const firstNames: string[] = [
    'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
    'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
    'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
    'Liam', 'Ella', 'Mason'
];

const lastNames: string[] = [
    'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
    'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
    'Allen', 'Young', 'King', 'Scott'
];

for (let i: number = 1; i <= 150; i++) {
    records.push({
        id: 'emp' + i,
        text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
    });
}

(window as any).default = (): void => {
    loadCultureFiles();
    // Local data
    let localObj: ListBox = new ListBox({
        dataSource: records,
        fields: { text: 'text', value: 'id' },
        enableVirtualization: true,
        height: '300px'
    });
    localObj.appendTo('#local');
};
