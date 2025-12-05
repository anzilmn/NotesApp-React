import React from 'react';

function NoteItem({ note, onEdit, onDelete }) {
  const handleDelete = () => {
    // Confirmation before deletion
    if (window.confirm(`Are you sure you want to delete "${note.title}"?`)) {
      onDelete(note.id);
    }
  };

  return (
    <div className="note-item">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <small>Created/Updated: {note.date}</small>
      <div className="actions">
        <button onClick={() => onEdit(note)}>Edit</button>
        <button onClick={handleDelete} className="delete-button">Delete</button>
      </div>
    </div>
  );
}

export default NoteItem;