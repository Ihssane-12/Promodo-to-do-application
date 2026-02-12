export const ui = {
    clean: () => document.getElementById('main-content').innerHTML = '',
    
    render: (html) => document.getElementById('main-content').innerHTML = html,
        getHomeHTML: (tasks) => {
        let listHTML = tasks.map(t => `
            <div class="bg-[#f3e8ff] p-4 rounded-3xl flex justify-between items-center mb-3 shadow-sm">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">📝</span>
                    <div><p class="font-bold text-sm">${t.title}</p></div>
                </div>
                <div class="text-[10px] font-bold">25MTS</div>
            </div>`).join('');
        
        return `<h2 class="text-center text-xl font-bold mb-6">Hello user</h2>
                <p class="font-bold text-gray-700 mb-4">Today's Tasks</p>
                ${listHTML || '<p class="text-center opacity-50 italic">"No tasks today? Take a breath!"</p>'}`;
    },
        getTasksHTML: (tasks) => {
        let listHTML = tasks.map(t => `
            <div class="bg-[#f3e8ff] p-4 rounded-3xl flex justify-between items-center mb-3">
                <p class="font-bold text-sm">${t.title}</p>
                <button class="delete-task" data-id="${t.id}"><i class="fas fa-trash text-gray-400"></i></button>
            </div>`).join('');

        return `<h2 class="text-center text-xl font-bold mb-6">Tasks</h2>
                <input id="task-input" class="w-full p-3 rounded-xl mb-2 shadow-inner outline-none border-none" placeholder="Task name...">
                <button id="add-task-btn" class="w-full bg-[#c084fc] text-white p-2 rounded-xl mb-6">Add Task</button>
                <div class="space-y-2">${listHTML}</div>`;
    },
}
