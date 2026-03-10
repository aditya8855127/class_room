let notes = [];

function loadNotes() {
  const saved = localStorage.getItem('stickyNotes');
  if (saved) {
    notes = JSON.parse(saved);
  } else {
    notes = [];
  }
  renderNotes();
}

function saveNotes() {
  localStorage.setItem('stickyNotes', JSON.stringify(notes));
}

function addNote() {
  const note = {
    id: Date.now(),
    title: 'New Note',
    content: '',
    date: new Date().toLocaleDateString()
  };
  notes.push(note);
  saveNotes();
  renderNotes();
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes();
}

function updateTitle(id, value) {
  const note = notes.find(n => n.id === id);
  if (note) {
    note.title = value;
    saveNotes();
  }
}

function updateContent(id, value) {
  const note = notes.find(n => n.id === id);
  if (note) {
    note.content = value;
    saveNotes();
  }
}

function renderNotes() {
  const container = document.getElementById('notes-container');
  container.innerHTML = '';

  if (notes.length === 0) {
    container.innerHTML = '<p style="color:#888; margin: 20px;">No notes yet. Click "+ Add Note" to create one.</p>';
    return;
  }

  notes.forEach(note => {
    const div = document.createElement('div');
    div.className = 'note';

    div.innerHTML = `
      <div class="note-header">
        <input
          type="text"
          value="${escapeHtml(note.title)}"
          placeholder="Title"
          oninput="updateTitle(${note.id}, this.value)"
        />
        <button class="delete-btn" onclick="deleteNote(${note.id})" title="Delete note">✕</button>
      </div>
      <textarea
        placeholder="Write your note here..."
        oninput="updateContent(${note.id}, this.value)"
      >${escapeHtml(note.content)}</textarea>
      <div class="note-footer">${note.date}</div>
    `;

    container.appendChild(div);
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Load notes on page start
loadNotes();
```

---

Save all 3 files in the **same folder** and it'll work. Your folder structure should look like:
```