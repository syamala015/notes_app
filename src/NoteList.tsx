import React, { useState } from 'react';
import { Button } from 'primereact/button';
import type { Note } from './models';
import NoteCard from './NoteCard';
import { ButtonGroup } from 'primereact/buttongroup';
import './index.css'

interface NoteListProps {
  notes: Note[];
}

const NoteList: React.FC<NoteListProps> = ({ notes }) => {
  const [noteList, setNoteList] = useState<Note[]>(notes);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const getRandomColor = () => {
  const colors = [
    "#f8b195", "#f67280", "#c06c84", "#6c5b7b", "#355c7d",
    "#99b898", "#feceab", "#ff847c", "#e84a5f", "#2a363b"
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};


  // Add new note
  const handleAdd = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now(),
      title,
      content,
      color: getRandomColor()
    };
    setNoteList([...noteList, newNote]);
  };

  // Save or update note
  const handleSave = () => {

    if (!title.trim() || !content.trim()) {
    alert("Both Title and Content are required!");
    return;
  }

    if (editingNoteId !== null) {
      // Update existing note
      setNoteList(noteList.map(note =>
        note.id === editingNoteId ? { ...note, title, content } : note
      ));
      setEditingNoteId(null);
    } else {
      // Add new note
      handleAdd(title, content);
    }
    setTitle('');
    setContent('');
  };

  // Edit note
  const handleEdit = (note: Note) => {
    setEditingNoteId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Delete note
  const handleDelete = (id: number) => {
    setNoteList(noteList.filter(note => note.id !== id));
  };

  return (
    <div>
      {noteList.map((note) => (
        <div key={note.id}>

          <NoteCard 
          title={note.title} 
          content={note.content} 
          color={note.color}
          />

          <ButtonGroup>
            <Button label="Edit" icon="pi pi-pencil" onClick={() => handleEdit(note)} />
            <Button label="Delete" icon="pi pi-trash" onClick={() => handleDelete(note.id)} />
            
          </ButtonGroup>
        </div>
      ))}

      <br /><br />

      <div className='container1'>

        <input
          type="text"
          placeholder="Title" required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-inputtext p-component"
        />
        <br /><br />

        <textarea
          placeholder="Content" required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="p-inputtextarea p-component"
        />
        <br /><br />
        
        <Button
          label={editingNoteId ? "Update" : "Save"}
          icon="pi pi-check"
          onClick={handleSave}
        />
      </div>
    </div>
  );
};

export default NoteList;
