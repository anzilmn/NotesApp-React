// --- src/App.js ---
import React, { useState, useEffect } from 'react';
import NoteItem from './components/NoteItem.jsx';
import NoteForm from './components/NoteForm.jsx';
import Header from './components/Header.jsx';
import './index.css';

// Key for localStorage
const NOTES_STORAGE_KEY = 'react-notes-app-v2';

function App() {
  // ... (State and useEffect logic are correct)

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const saveNote = (newNote) => {
    if (Object.keys(newNote).length === 0) {
      setEditingNote(null);
      return;
    }

    if (newNote.id) {
      setNotes(prevNotes =>
        prevNotes.map(note => (note.id === newNote.id ? { ...newNote, date: new Date().toLocaleDateString() } : note))
      );
      setEditingNote(null);
    } else {
      const noteWithId = {
        ...newNote,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
      };
      setNotes(prevNotes => [noteWithId, ...prevNotes]);
    }
  };

  const startEditing = (note) => {
    setEditingNote(note);
  };

  const deleteNote = (id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  return (
    <div className="app-container">
      <Header />
      <div className="content-wrapper">
        {/* 🔥 FIX: Adding the key here forces the NoteForm to re-initialize 
           whenever editingNote changes, eliminating the need for useEffect inside NoteForm. */}
        <NoteForm 
          key={editingNote ? editingNote.id : 'new-note'}
          currentNote={editingNote} 
          saveNote={saveNote} 
        />

        <h2>Your Notes ({notes.length})</h2>
        <div className="notes-list">
          {notes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              onEdit={startEditing}
              onDelete={deleteNote}
            />
          ))}
          {notes.length === 0 && <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>No notes yet! Start adding one above.</p>}
        </div>
      </div>
    </div>
  );
}

export default App;