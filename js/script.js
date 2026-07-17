// ==========================================
// To-Do List Life Dashboard - Main Script
// ==========================================


const timeEl = document.getElementById('time');
const dateEl = document.getElementById('date');
const greetingEl = document.getElementById('greeting');

function updateClock() {
  const now = new Date();

  // Time HH:MM:SS
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  timeEl.textContent = `${hh}:${mm}:${ss}`;

  
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('en-US', options);

  
  const hour = now.getHours();
  let greetingText = 'Good Evening';
  if (hour < 12) greetingText = 'Good Morning';
  else if (hour < 18) greetingText = 'Good Afternoon';
  greetingEl.textContent = greetingText;
}

updateClock();
setInterval(updateClock, 1000);


const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

const DEFAULT_TIME = 25 * 60; // 25 minutes in seconds
let remainingSeconds = DEFAULT_TIME;
let timerInterval = null;

function renderTimer() {
  const min = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const sec = String(remainingSeconds % 60).padStart(2, '0');
  timerDisplay.textContent = `${min}:${sec}`;
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      renderTimer();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  stopTimer();
  remainingSeconds = DEFAULT_TIME;
  renderTimer();
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

renderTimer();


const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [
  { id: '1', text: 'belanja', done: false },
  { id: '2', text: 'belajar', done: false }
];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.dataset.id = task.id;

    li.innerHTML = `
      <input type="checkbox" ${task.done ? 'checked' : ''}>
      <span class="task-text" contenteditable="false">${escapeHtml(task.text)}</span>
      <button class="btn btn-danger delete-task">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  
  const alreadyExists = tasks.some(
    (t) => t.text.toLowerCase() === text.toLowerCase()
  );
  if (alreadyExists) {
    alert('Task already exists!');
    return;
  }

  tasks.push({
    id: Date.now().toString(),
    text: text,
    done: false
  });

  taskInput.value = '';
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});


taskList.addEventListener('click', (e) => {
  const li = e.target.closest('.task-item');
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.matches('input[type="checkbox"]')) {
    const task = tasks.find((t) => t.id === id);
    task.done = e.target.checked;
    saveTasks();
    renderTasks();
  }

  if (e.target.matches('.delete-task')) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
  }
});


taskList.addEventListener('dblclick', (e) => {
  if (e.target.matches('.task-text')) {
    e.target.contentEditable = 'true';
    e.target.focus();
  }
});

taskList.addEventListener(
  'blur',
  (e) => {
    if (e.target.matches('.task-text')) {
      const li = e.target.closest('.task-item');
      const id = li.dataset.id;
      const task = tasks.find((t) => t.id === id);
      const newText = e.target.textContent.trim();

      if (newText !== '') {
        task.text = newText;
      }
      e.target.contentEditable = 'false';
      saveTasks();
      renderTasks();
    }
  },
  true
);

taskList.addEventListener('keydown', (e) => {
  if (e.target.matches('.task-text') && e.key === 'Enter') {
    e.preventDefault();
    e.target.blur();
  }
});

renderTasks();

const linkNameInput = document.getElementById('linkNameInput');
const linkUrlInput = document.getElementById('linkUrlInput');
const addLinkBtn = document.getElementById('addLinkBtn');
const linkList = document.getElementById('linkList');

let quickLinks = JSON.parse(localStorage.getItem('quickLinks')) || [
  { id: '1', name: 'Google', url: 'https://google.com' },
  { id: '2', name: 'Gmail', url: 'https://gmail.com' },
  { id: '3', name: 'Calendar', url: 'https://calendar.google.com' }
];

function saveLinks() {
  localStorage.setItem('quickLinks', JSON.stringify(quickLinks));
}

function renderLinks() {
  linkList.innerHTML = '';

  quickLinks.forEach((link) => {
    const a = document.createElement('a');
    a.className = 'link-chip';
    a.href = normalizeUrl(link.url);
    a.target = '_blank';
    a.dataset.id = link.id;

    a.innerHTML = `
      ${escapeHtml(link.name)}
      <span class="remove-link">&times;</span>
    `;

    linkList.appendChild(a);
  });
}

function normalizeUrl(url) {
  if (!/^https?:\/\//i.test(url)) {
    return 'https://' + url;
  }
  return url;
}

function addLink() {
  const name = linkNameInput.value.trim();
  const url = linkUrlInput.value.trim();

  if (name === '' || url === '') return;

  quickLinks.push({
    id: Date.now().toString(),
    name: name,
    url: url
  });

  linkNameInput.value = '';
  linkUrlInput.value = '';
  saveLinks();
  renderLinks();
}

addLinkBtn.addEventListener('click', addLink);

linkList.addEventListener('click', (e) => {
  if (e.target.matches('.remove-link')) {
    e.preventDefault();
    e.stopPropagation();
    const chip = e.target.closest('.link-chip');
    const id = chip.dataset.id;
    quickLinks = quickLinks.filter((l) => l.id !== id);
    saveLinks();
    renderLinks();
  }
});

renderLinks();
