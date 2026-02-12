export const ui = {
    clean: () => document.getElementById('main-content').innerHTML = '',
    
    render: (html) => document.getElementById('main-content').innerHTML = html,
}
