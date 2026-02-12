import { storage } from './storage.js';
import { ui } from './ui.js';

export const todo = {
    
init: (refreshHome) => {
    const tasks = storage.load();
    ui.render(ui.getTasksHTML(tasks))
}
}