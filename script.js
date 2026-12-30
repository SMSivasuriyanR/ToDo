// ---------- Data ----------
let tasks = [];

const stored = localStorage.getItem('tasks');
if (stored) {
  tasks = JSON.parse(stored);
}

// ---------- DOM elements ----------
const form = document.getElementById('add-task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const count = document.getElementById('task-count');

// ---------- Render ----------
function render() {
  // clear list
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    // checkbox to toggle completed
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = !!task.completed;
    checkbox.setAttribute('aria-label', 'Mark task as done');
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveAndRender();
    });
    li.appendChild(checkbox);

    // task text with completed class
    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;
    li.appendChild(text);
    if (task.completed) {
      li.classList.add('completed');
    }

    // remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', (e) => {
      // stop the click from toggling completed on the li
      e.stopPropagation();
      tasks.splice(index, 1);
      saveAndRender();
    });

    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
}

// ---------- Save to localStorage ----------
function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  render();
}

// ---------- Add task ----------
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return; // ignore empty

  tasks.push({ text, completed: false });
  input.value = '';
  saveAndRender();
});

// ---------- Initial render ----------
render();