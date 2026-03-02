const taskParent = document.querySelector('#task-parent');
const inputWrapper = document.createElement('div');

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Введите задачу';

const addBtn = document.createElement('button');
addBtn.textContent = 'Добавить';

const livePreview = document.createElement('div');
livePreview.style.margin = '5px 0';
livePreview.style.fontStyle = 'italic';
livePreview.style.color = '#555';
livePreview.textContent = 'Текст задачи будет здесь...';

const searchInput = document.createElement('input');
searchInput.type = 'text';
searchInput.placeholder = 'Поиск задач...';
searchInput.style.marginTop = '10px';
searchInput.style.display = 'block';

inputWrapper.append(input, addBtn, livePreview, searchInput);
taskParent.before(inputWrapper);

const counter = document.createElement('div');
counter.style.margin = '10px 0';
counter.style.fontWeight = 'bold';
taskParent.before(counter);

function updateCounter() {
    counter.textContent = `Всего задач: ${taskParent.querySelectorAll('.task-item').length}`;
}

const STORAGE_KEY = 'tasks';

function saveTasks() {
    const tasks = [];
    taskParent.querySelectorAll('.task-item > span').forEach(span => {
        tasks.push(span.textContent);
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    JSON.parse(saved).forEach(task => createTask(task));
}

function createTask(text) {
    const taskItem = document.createElement('li');
    taskItem.classList.add('task-item');

    taskItem.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Удалить</button>
    `;

    taskParent.append(taskItem);
    updateCounter();
}

addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;

    createTask(text);
    saveTasks();

    input.value = '';
    livePreview.textContent = 'Текст задачи будет здесь...';
});

input.addEventListener('keydown', e => {
    if (e.key === 'Enter') addBtn.click();
});

input.addEventListener('input', () => {
    livePreview.textContent = input.value || 'Текст задачи будет здесь...';
});

taskParent.addEventListener('click', event => {
    const deleteBtn = event.target.closest('.delete-btn');
    if (deleteBtn) {
        deleteBtn.closest('.task-item').remove();
        updateCounter();
        saveTasks();
        return;
    }

    const span = event.target.closest('span');
    if (!span) return;

    const currentText = span.textContent;
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.value = currentText;
    editInput.style.width = '70%';

    span.replaceWith(editInput);
    editInput.focus();

    function save() {
        const newSpan = document.createElement('span');
        newSpan.textContent = editInput.value.trim() || currentText;
        editInput.replaceWith(newSpan);
        saveTasks();
    }

    editInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') save();
    });
    editInput.addEventListener('blur', save);
});

searchInput.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    taskParent.querySelectorAll('.task-item').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(filter) ? '' : 'none';
    });
});

const grid = document.querySelector('#grid-container');
if (grid) {
    grid.addEventListener('click', e => {
        const active = grid.querySelector('.box.active');
        if (active) active.classList.remove('active');
        e.target.classList.add('active');
    });
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        e.preventDefault();
        alert('Escape запрещен на этом уроке!:)');
    }

    if (e.key === 'Delete' && document.activeElement === input) {
        e.preventDefault();
        alert('Клавиша Delete запрещена в поле ввода!:)');
    }
});

document.addEventListener('contextmenu', e => {
    e.preventDefault();
    alert('Правая кнопка мыши отключена на этом уроке!:)');
});