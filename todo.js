import { storage } from './storage.js';
import { ui } from './ui.js';

export const todo = {
    init: (refreshHome) => {
        const tasks = storage.load();
        ui.render(ui.getTasksHTML(tasks));

        document.getElementById('add-task-btn').onclick = () => {
            const input = document.getElementById('task-input');
            const regex = /^[a-zA-Z0-9 ]+$/;
            if (input.value && regex.test(input.value)) {
                tasks.push({ id: Date.now(), title: input.value });
                storage.save(tasks);
                todo.init();
            } else { alert("Nom invalide !"); }
        };
    }
}
    