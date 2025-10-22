// Notes App - Main Application Logic

class NotesApp {
    constructor() {
        this.notes = [];
        this.editingNoteId = null;
        this.init();
    }

    init() {
        this.loadNotesFromStorage();
        this.setupEventListeners();
        this.renderNotes();
    }

    // Local Storage Methods
    loadNotesFromStorage() {
        const storedNotes = localStorage.getItem('notes');
        if (storedNotes) {
            this.notes = JSON.parse(storedNotes);
        }
    }

    saveNotesToStorage() {
        localStorage.setItem('notes', JSON.stringify(this.notes));
    }

    // Event Listeners
    setupEventListeners() {
        // Add Note Button
        document.getElementById('addNoteBtn').addEventListener('click', () => {
            this.openModal();
        });

        // Close Modal Button
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        // Cancel Button
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Modal Click Outside
        document.getElementById('noteModal').addEventListener('click', (e) => {
            if (e.target.id === 'noteModal') {
                this.closeModal();
            }
        });

        // Form Submit
        document.getElementById('noteForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveNote();
        });

        // Search Input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchNotes(e.target.value);
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    // Modal Methods
    openModal(note = null) {
        const modal = document.getElementById('noteModal');
        const modalTitle = document.getElementById('modalTitle');
        const noteTitle = document.getElementById('noteTitle');
        const noteContent = document.getElementById('noteContent');

        if (note) {
            // Edit mode
            this.editingNoteId = note.id;
            modalTitle.textContent = 'Edit Note';
            noteTitle.value = note.title;
            noteContent.value = note.content;
        } else {
            // Add mode
            this.editingNoteId = null;
            modalTitle.textContent = 'New Note';
            noteTitle.value = '';
            noteContent.value = '';
        }

        modal.classList.add('active');
        noteTitle.focus();
    }

    closeModal() {
        const modal = document.getElementById('noteModal');
        modal.classList.remove('active');
        this.editingNoteId = null;
        document.getElementById('noteForm').reset();
    }

    // CRUD Operations
    saveNote() {
        const title = document.getElementById('noteTitle').value.trim();
        const content = document.getElementById('noteContent').value.trim();

        if (!title || !content) {
            alert('Please fill in both title and content');
            return;
        }

        if (this.editingNoteId) {
            // Update existing note
            this.updateNote(this.editingNoteId, title, content);
        } else {
            // Create new note
            this.createNote(title, content);
        }

        this.closeModal();
    }

    createNote(title, content) {
        const note = {
            id: Date.now().toString(),
            title: title,
            content: content,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.notes.unshift(note);
        this.saveNotesToStorage();
        this.renderNotes();
    }

    updateNote(id, title, content) {
        const noteIndex = this.notes.findIndex(note => note.id === id);
        if (noteIndex !== -1) {
            this.notes[noteIndex].title = title;
            this.notes[noteIndex].content = content;
            this.notes[noteIndex].updatedAt = new Date().toISOString();
            this.saveNotesToStorage();
            this.renderNotes();
        }
    }

    deleteNote(id) {
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(note => note.id !== id);
            this.saveNotesToStorage();
            this.renderNotes();
        }
    }

    editNote(id) {
        const note = this.notes.find(note => note.id === id);
        if (note) {
            this.openModal(note);
        }
    }

    // Render Methods
    renderNotes(notesToRender = this.notes) {
        const notesContainer = document.getElementById('notesContainer');
        const emptyState = document.getElementById('emptyState');

        if (notesToRender.length === 0) {
            notesContainer.innerHTML = '';
            emptyState.classList.add('active');
            return;
        }

        emptyState.classList.remove('active');
        notesContainer.innerHTML = notesToRender.map(note => this.createNoteCard(note)).join('');

        // Add event listeners to note action buttons
        notesToRender.forEach(note => {
            document.getElementById(`edit-${note.id}`).addEventListener('click', () => {
                this.editNote(note.id);
            });

            document.getElementById(`delete-${note.id}`).addEventListener('click', () => {
                this.deleteNote(note.id);
            });
        });
    }

    createNoteCard(note) {
        const date = new Date(note.updatedAt);
        const formattedDate = this.formatDate(date);

        return `
            <div class="note-card">
                <div class="note-header">
                    <h3 class="note-title">${this.escapeHtml(note.title)}</h3>
                    <p class="note-date">${formattedDate}</p>
                </div>
                <p class="note-content">${this.escapeHtml(note.content)}</p>
                <div class="note-actions">
                    <button class="btn btn-edit" id="edit-${note.id}">Edit</button>
                    <button class="btn btn-danger" id="delete-${note.id}">Delete</button>
                </div>
            </div>
        `;
    }

    // Search Method
    searchNotes(query) {
        const searchQuery = query.toLowerCase().trim();

        if (!searchQuery) {
            this.renderNotes();
            return;
        }

        const filteredNotes = this.notes.filter(note => {
            return note.title.toLowerCase().includes(searchQuery) ||
                   note.content.toLowerCase().includes(searchQuery);
        });

        this.renderNotes(filteredNotes);
    }

    // Utility Methods
    formatDate(date) {
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 7) {
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } else if (days > 0) {
            return `${days} day${days > 1 ? 's' : ''} ago`;
        } else if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        } else if (minutes > 0) {
            return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        } else {
            return 'Just now';
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NotesApp();
});
