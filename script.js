// ============================================================
// Power Team Project Tracker — script.js
// Everything is stored in the browser's localStorage.
// No backend / server involved.
// ============================================================

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

// Close mobile nav after clicking a link
siteNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => siteNav.classList.remove('open'));
});

/* ============================================================
   0. EDITABLE PROJECT FIELDS (Title / Abstract / Objectives)
   ============================================================ */

const PROJECT_KEY = 'powerTeam_projectContent';

const editableFields = [
  { el: document.getElementById('projectTitle'), key: 'title', isList: false },
  { el: document.getElementById('projectAbstract'), key: 'abstract', isList: false },
  { el: document.getElementById('projectObjectives'), key: 'objectives', isList: true }
];

function loadProjectContent() {
  const stored = localStorage.getItem(PROJECT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch (e) {
    return null;
  }
}

function saveProjectContent() {
  const data = {};
  editableFields.forEach(field => {
    if (!field.el) return;
    data[field.key] = field.isList ? field.el.innerHTML : field.el.textContent;
  });
  localStorage.setItem(PROJECT_KEY, JSON.stringify(data));
}

function updatePlaceholderState(field) {
  if (!field.el) return;
  const isEmpty = field.el.textContent.trim() === '';
  field.el.classList.toggle('is-empty', isEmpty);
}

function initEditableFields() {
  const saved = loadProjectContent();

  editableFields.forEach(field => {
    if (!field.el) return;

    // Restore previously saved content, if any
    if (saved && saved[field.key] !== undefined) {
      if (field.isList) {
        field.el.innerHTML = saved[field.key];
      } else {
        field.el.textContent = saved[field.key];
      }
    }

    // Remove the italic "placeholder" look as soon as the user edits
    field.el.addEventListener('focus', () => {
      field.el.classList.remove('placeholder', 'placeholder-list');
    });

    field.el.addEventListener('blur', () => {
      updatePlaceholderState(field);
      saveProjectContent();
    });

    field.el.addEventListener('input', () => {
      saveProjectContent();
    });

    updatePlaceholderState(field);
  });
}

initEditableFields();

/* ============================================================
   1. WEEKLY TASKS
   ============================================================ */

const TASKS_KEY = 'powerTeam_tasks';
const STATUS_ORDER = ['Not started', 'In progress', 'Done'];

const defaultTasks = [
  { id: 't1', name: 'Study basic power electronics', owner: 'Nair', week: 'Week 1', status: 'Not started' },
  { id: 't2', name: 'Simulate buck & boost in MATLAB/Simulink', owner: 'Rajesh', week: 'Week 2', status: 'Not started' },
  { id: 't3', name: 'Build single-output flyback model', owner: 'Rahul', week: 'Week 3', status: 'Not started' },
  { id: 't4', name: 'Extend flyback to two outputs', owner: 'Sooraj', week: 'Week 4', status: 'Not started' },
  { id: 't5', name: 'Build 5-level CHB inverter model', owner: 'Vivek', week: 'Week 6', status: 'Not started' },
  { id: 't6', name: 'Integrate flyback + inverter', owner: 'Nair', week: 'Week 10', status: 'Not started' }
];

function loadTasks() {
  const stored = localStorage.getItem(TASKS_KEY);
  if (!stored) {
    saveTasks(defaultTasks);
    return defaultTasks;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultTasks;
  }
}

function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function statusClass(status) {
  if (status === 'In progress') return 'status-in-progress';
  if (status === 'Done') return 'status-done';
  return 'status-not-started';
}

function renderTasks() {
  const tasks = loadTasks();
  const tbody = document.getElementById('taskTableBody');
  tbody.innerHTML = '';

  if (tasks.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-state">No tasks yet. Add one below.</td></tr>';
    return;
  }

  tasks.forEach(task => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(task.name)}</td>
      <td>${escapeHtml(task.owner)}</td>
      <td>${escapeHtml(task.week)}</td>
      <td>
        <button class="status-pill ${statusClass(task.status)}" data-id="${task.id}">${task.status}</button>
        <button class="remove-btn" data-remove="${task.id}" title="Remove task">✕</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Cycle status on click
  tbody.querySelectorAll('.status-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const allTasks = loadTasks();
      const task = allTasks.find(t => t.id === id);
      if (!task) return;
      const currentIndex = STATUS_ORDER.indexOf(task.status);
      task.status = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];
      saveTasks(allTasks);
      renderTasks();
    });
  });

  // Remove task
  tbody.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove');
      const allTasks = loadTasks().filter(t => t.id !== id);
      saveTasks(allTasks);
      renderTasks();
    });
  });
}

document.getElementById('addTaskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('newTaskName').value.trim();
  const owner = document.getElementById('newTaskOwner').value;
  const week = document.getElementById('newTaskWeek').value.trim();
  if (!name || !week) return;

  const tasks = loadTasks();
  tasks.push({
    id: 't_' + Date.now(),
    name,
    owner,
    week,
    status: 'Not started'
  });
  saveTasks(tasks);
  renderTasks();
  e.target.reset();
});

/* ============================================================
   2. UPDATES & LOG
   ============================================================ */

const LOG_KEY = 'powerTeam_logEntries';

function loadLogEntries() {
  const stored = localStorage.getItem(LOG_KEY);
  try {
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

function saveLogEntries(entries) {
  localStorage.setItem(LOG_KEY, JSON.stringify(entries));
}

function renderLogEntries() {
  const entries = loadLogEntries();
  const list = document.getElementById('logList');
  list.innerHTML = '';

  if (entries.length === 0) {
    list.innerHTML = '<p class="empty-state">No log entries yet. Add the first update above.</p>';
    return;
  }

  // Newest first
  entries.slice().reverse().forEach(entry => {
    const div = document.createElement('div');
    div.className = 'entry-item';
    div.innerHTML = `
      <div class="entry-meta">
        <span><strong>${escapeHtml(entry.author)}</strong> · ${escapeHtml(entry.week)}</span>
        <span>${new Date(entry.timestamp).toLocaleString()}</span>
      </div>
      <p>${escapeHtml(entry.text)}</p>
    `;
    list.appendChild(div);
  });
}

document.getElementById('logForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const author = document.getElementById('logAuthor').value.trim();
  const week = document.getElementById('logWeek').value.trim();
  const text = document.getElementById('logText').value.trim();
  if (!author || !week || !text) return;

  const entries = loadLogEntries();
  entries.push({
    id: 'log_' + Date.now(),
    author,
    week,
    text,
    timestamp: Date.now()
  });
  saveLogEntries(entries);
  renderLogEntries();
  e.target.reset();
});

/* ============================================================
   3. TEAM INPUT NOTES
   ============================================================ */

const NOTES_KEY = 'powerTeam_notes';

function loadNotes() {
  const stored = localStorage.getItem(NOTES_KEY);
  try {
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  const list = document.getElementById('noteList');
  list.innerHTML = '';

  if (notes.length === 0) {
    list.innerHTML = '<p class="empty-state">No notes yet. Be the first to add one above.</p>';
    return;
  }

  notes.slice().reverse().forEach(note => {
    const div = document.createElement('div');
    div.className = 'entry-item';
    div.innerHTML = `
      <div class="entry-meta">
        <span><strong>${escapeHtml(note.name)}</strong> <span class="entry-tag">${escapeHtml(note.type)}</span></span>
        <span>${new Date(note.timestamp).toLocaleString()}</span>
      </div>
      <p>${escapeHtml(note.message)}</p>
    `;
    list.appendChild(div);
  });
}

document.getElementById('noteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('noteName').value;
  const type = document.getElementById('noteType').value;
  const message = document.getElementById('noteMessage').value.trim();
  if (!message) return;

  const notes = loadNotes();
  notes.push({
    id: 'note_' + Date.now(),
    name,
    type,
    message,
    timestamp: Date.now()
  });
  saveNotes(notes);
  renderNotes();
  e.target.reset();
});

/* ============================================================
   Utility
   ============================================================ */

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================================
   Init
   ============================================================ */

renderTasks();
renderLogEntries();
renderNotes();
