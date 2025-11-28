const tasksEl = document.getElementById('tasks');
const newTask = document.getElementById('newTask');
const addBtn = document.getElementById('addBtn');
const clearAll = document.getElementById('clearAll');
const totalEl = document.getElementById('total');

let tasks = [];

function render() {
    tasksEl.innerHTML = "";
    tasks.forEach(t => {
        const li = document.createElement('li');
        li.className = 'task';
        li.innerHTML = `
            <span>${t.text}</span>
            <div>
                <button class="icon ok ${t.status === 'done' ? 'marked' : ''}">✓</button>
                <button class="icon no ${t.status === 'failed' ? 'marked' : ''}">X</button>
                <button class="icon del">🗑</button>
            </div>
        `;
        li.querySelector('.ok').onclick = () => toggle(t, 'done');
        li.querySelector('.no').onclick = () => toggle(t, 'failed');
        li.querySelector('.del').onclick = () => remove(t);
        tasksEl.appendChild(li);
    });
    totalEl.textContent = tasks.length;
}
// Removed duplicate DOM queries and imperative addTask/updateCount implementation
// to avoid redeclaring block-scoped variables; the script now uses the
// initial declarations (tasksEl, newTask, addBtn, clearAll, totalEl, tasks array)
// and the render()/addBtn.onclick logic already present elsewhere in this file.
function toggle(t, type) {
    t.status = t.status === type ? 'none' : type;
    render();
}

function remove(t) {
    tasks = tasks.filter(x => x !== t);
    render();
}

addBtn.onclick = () => {
    if (newTask.value.trim()) {
        tasks.push({ text: newTask.value, status: 'none' });
        newTask.value = '';
        render();
    }
};

newTask.onkeydown = (e) => {
    if (e.key === 'Enter') addBtn.onclick();
};

clearAll.onclick = () => {
    tasks = [];
    render();
};

render();