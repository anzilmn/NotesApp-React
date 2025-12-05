import React, { useState } from 'react';

function NoteForm({ currentNote, saveNote }) {
  // State is initialized based on the props passed on creation/remounting.
  const [title, setTitle] = useState(currentNote ? currentNote.title : '');
  const [content, setContent] = useState(currentNote ? currentNote.content : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Title and content cannot be empty.');
      return;
    }

    const noteToSave = {
      id: currentNote ? currentNote.id : null, // Keep ID if editing
      title,
      content,
    };

    saveNote(noteToSave);
    
    // 🔥 FIX: Manual reset is needed ONLY when creating a new note
    // (i.e., when currentNote is null) because the component key doesn't change.
    if (!currentNote) {
      setTitle('');
      setContent('');
    }
    
    // When editing (currentNote is present), saveNote(noteToSave) in App.js 
    // sets editingNote to null, which changes the key and handles the reset.
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h3>{currentNote ? '✏️ Edit Note' : '➕ Add New Note'}</h3>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Note content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      ></textarea>
      <button type="submit">
        {currentNote ? 'Update Note' : 'Create Note'}
      </button>
      {currentNote && (
        <button 
          type="button" 
          onClick={() => saveNote({})} 
          className="cancel-button"
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default NoteForm;