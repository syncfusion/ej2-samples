import { loadCultureFiles } from '../common/culture-loader';
import { ConversationManagerPrimitive } from '@syncfusion/ej2-interactive-chat';

(window as any).default = (): void => {
    loadCultureFiles();

    let HOUR = 3600000;
    let DAY = 24 * HOUR;
    let messages: any = {};
    let store: any[] = [
        { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
        { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
        { id: 'c3', title: 'Debug the login redirect', updatedAt: Date.now() - DAY, running: true },
        { id: 'c4', title: 'Weekly report draft', updatedAt: Date.now() - 3 * DAY },
        { id: 'c5', title: 'Recipe ideas for dinner', updatedAt: Date.now() - 12 * DAY },
        { id: 'c6', title: 'Branch: launch copy', updatedAt: Date.now() - 4 * HOUR, parentId: 'c1' },
        { id: 'c7', title: 'Old budget notes', updatedAt: Date.now() - 40 * DAY, archived: true }
    ];
    messages.c1 = ['Draft the launch checklist.', 'Fushimi Inari opens at dawn, so plan the trip around it.'];
    messages.c2 = ['# Trip to Japan', '- Visit Fushimi Inari at dawn to avoid the crowds.', '- Book the rail pass before you travel.', '- Plan the Kyoto and Tokyo days around the train times.'];
    let nextId = 8;
    let manager: any;

    function find(id: any) {
        return store.filter(function (item: any) { return item.id === id; })[0];
    }

    function copyOf(item: any) {
        let copy: any = {};
        Object.keys(item).forEach(function (key: any) { copy[key] = item[key]; });
        return copy;
    }

    function apply(ids: any, change: any) {
        store = store.map(function (item: any) {
            if (ids.indexOf(item.id) === -1) {
                return item;
            }
            let copy = copyOf(item);
            change(copy);
            copy.updatedAt = Date.now();
            return copy;
        });
        manager.conversations = store.slice();
    }

    function showChat(id: any) {
        let item = find(id);
        document.getElementById('title').textContent = item ? item.title : 'No conversation open';
        let chat = document.getElementById('chat');
        chat.textContent = '';
        if (!item) {
            chat.textContent = 'Select a conversation.';
            return;
        }
        let list: any = null;
        (messages[id] || ['(no messages yet)']).forEach(function (text: any) {
            let node: any;
            if (text.indexOf('- ') === 0) {
                if (!list) {
                    list = document.createElement('ul');
                    chat.appendChild(list);
                }
                node = document.createElement('li');
                node.textContent = text.substring(2);
                list.appendChild(node);
                return;
            }
            list = null;
            if (text.indexOf('# ') === 0) {
                node = document.createElement('h5');
                node.textContent = text.substring(2);
            } else {
                node = document.createElement('p');
                node.textContent = text;
            }
            chat.appendChild(node);
        });
    }

    function toMarkdown(items: any) {
        return items.map(function (item: any) { return '# ' + item.title + '\n\n' + (messages[item.id] || []).join('\n\n'); }).join('\n\n---\n\n');
    }

    manager = new ConversationManagerPrimitive({
        conversations: store.slice(),
        activeId: 'c2',
        headerTitle: 'Contoso Copilot',
        navItems: [{ id: 'projects', text: 'Projects' }, { id: 'library', text: 'Library', badge: '3' }],
        footerItems: [{ id: 'account', text: 'User 1', description: 'Pro plan', avatarText: 'U1',
            menuItems: [{ id: 'settings', text: 'Settings' }, { id: 'sign-out', text: 'Sign out' }] }],
        select: function (args: any) {
            showChat(args.id);
        },
        create: function () {
            let id = 'c' + nextId++;
            store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(store);
            manager.conversations = store.slice();
            manager.activeId = id;
            showChat(id);
        },
        rename: function (args: any) {
            apply([args.id], function (item: any) { item.title = args.title; });
        },
        pin: function (args: any) {
            apply(args.ids, function (item: any) { item.pinned = !!args.pinned; });
        },
        archive: function (args: any) {
            apply(args.ids, function (item: any) { item.archived = true; });
        },
        restore: function (args: any) {
            if (args.source === 'Undo') {
                store = store.concat(args.items);
                manager.conversations = store.slice();
            } else {
                apply(args.ids, function (item: any) { item.archived = false; });
            }
        },
        delete: function (args: any) {
            store = store.filter(function (item: any) { return args.ids.indexOf(item.id) === -1; });
            manager.conversations = store.slice();
        },
        deleteCommit: function (args: any) {
            delete messages[args.ids[0]];
        },
        branch: function (args: any) {
            let source = find(args.ids[0]);
            let id = 'c' + nextId++;
            store = [{ id: id, title: 'Branch: ' + source.title, parentId: source.id, updatedAt: Date.now() }].concat(store);
            manager.conversations = store.slice();
        },
        search: function (args: any) {
            let query = args.query.toLowerCase();
            Object.keys(messages).forEach(function (id: any) {
                let hit = messages[id].filter(function (text: any) { return text.toLowerCase().indexOf(query) !== -1; })[0];
                if (hit) {
                    args.results.push({ id: id, snippet: hit });
                }
            });
        },
        import: function (args: any) {
            let list = args.json.conversations;
            if (!list || !list.length) {
                args.error = 'Missing "conversations" array';
                return;
            }
            store = store.concat(list.map(function (entry: any) {
                return { id: 'i' + nextId++, title: entry.title || 'Imported', updatedAt: Date.now() };
            }));
            manager.conversations = store.slice();
        },
        export: function (args: any) {
            args.content = args.format === 'Json' ? JSON.stringify({ conversations: args.items.map(function (item: any) {
                return { id: item.id, title: item.title, messages: messages[item.id] || [] };
            }) }, null, 2) : toMarkdown(args.items);
            args.fileName = args.ids.length === 1 ? args.ids[0] + (args.format === 'Json' ? '.json' : '.md') : '';
        }
    });
    manager.appendTo('#history');
    showChat('c2');

    // The application renders the button that opens the panel in its own header and calls toggle(true).
    document.getElementById('open').onclick = function () { manager.toggle(true); };
};
