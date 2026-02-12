app.js
import { ui } from './ui.js';
import { storage } from './storage.js';
import { todo } from './todo.js';
import { timer } from './timer.js';

const initHome = () => ui.render(ui.getHomeHTML(storage.load()));

document.getElementById('nav-home').onclick = initHome;
document.getElementById('nav-tasks').onclick = () => todo.init();
document.getElementById('nav-timer').onclick = () => timer.render();

// Launch app
initHome();