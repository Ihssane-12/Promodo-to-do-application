export const storage = {
    save: (tasks) => localStorage.setItem('pomodoro_tasks', JSON.stringify(tasks)),
    load: () => JSON.parse(localStorage.getItem('pomodoro_tasks')) || []
};