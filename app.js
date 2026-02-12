import { ui } from './ui.js';
import { storage } from './storage.js';
import { todo } from './todo.js';
import { timer } from './timer.js';


const initHome = () => ui.render(ui.getHomeHTML(storage.load()));