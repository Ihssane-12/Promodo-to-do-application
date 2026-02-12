import { ui } from './ui.js';
import { storage } from './storage.js';

let timeLeft = 25 * 60;
let timerId = null;
let currentTask = "";

export const timer = {
    render: () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const tasks = storage.load();
    ui.render(ui.getTimerHTML(mins, secs, tasks, currentTask));
    
    document.getElementById('start-stop-timer').onclick = timer.toggle;
    document.getElementById('reset-timer').onclick = timer.reset;
    document.getElementById('timer-select').onchange = (e) => currentTask = e.target.value;
},
toggle: () => {
    if (timerId) { 
        clearInterval(timerId); 
        timerId = null; 
    }
    else { 
        timerId = setInterval(() => { 
            timeLeft--; 
            timer.render(); 
            if(timeLeft<=0) clearInterval(timerId); 
        }, 1000); 
    }
    timer.render();
},
reset: () => { 
    timeLeft = 25 * 60; 
    timer.render(); 
}

};