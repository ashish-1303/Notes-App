import React, { useState, useEffect } from "react";

export const NotesApp = () => 
{
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null); 

  useEffect(() => 
  {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  useEffect(() => 
  {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => 
  {
    if(message) 
    {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => 
  {
    if (title.trim() !== "" || description.trim() !== "") 
    {
      setError("");
    }
  }, [title, description]);

  //  Function for saving the notes

  const handleSave = () => 
  {
    if (!title.trim() || !description.trim()) 
    {
      setError("Title and Description cannot be empty!");
      return;
    }

   //  If a note is being edited 

    if (editId) 
    {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title, description, date: new Date().toLocaleString() }
          : note
      );

      setNotes(updatedNotes);
      setTitle("");
      setDescription("");
      setEditId(null);

      setMessage("Note Updated Successfully!");
      return;
    }

    // If not being edited, create a new note

    const newNote = 
    {
      id: crypto.randomUUID(),
      title,
      description,
      date: new Date().toLocaleString(),
    };

    setNotes([newNote, ...notes]);
    setTitle("");
    setDescription("");
    setMessage("Note Saved Successfully!");
  };

  const deleteNote = (id) => 
  {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    setMessage("Note Deleted Successfully!");
  };

  const editNote = (note) => 
  {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note.id);    // Enabling edit mode
  };

  return (
    <div className="min-h-screen bg-amber-100 p-5">

      <h1 className="text-4xl font-bold text-center mb-6">
        Notes App
      </h1>

      {message && (
        <p className="text-center text-green-700 font-semibold mb-3">
          {message}
        </p>
      )}

      <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
        
        <input
          className="w-full border p-2 rounded-xl mb-2"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border p-3 rounded-xl mb-2 h-32"
          placeholder="Write content here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        { error && (
          <p className="text-red-600 text-lg mb-3 font-bold"> {error} </p>)
        }

        <button
          className="bg-blue-600 text-white w-full py-3 
          rounded-xl text-lg hover:bg-blue-700 transition"
          onClick = {handleSave}
        >
          {editId ? "Update Note" : "Save Note"}   
        </button>
      </div>

      <div className="space-y-4">

        {notes.length === 0 ? (
          <p className="text-center text-lg">
            No notes saved yet.
          </p>
        ) : (
          notes.map((note) => (

            <div
              key={note.id}
              className="bg-white rounded-xl shadow p-4 border-l-4 border-yellow-500"
            >
              <h2 className="text-xl font-semibold mb-1">{note.title}</h2>
              <p className="text-gray-700 mb-2">{note.description}</p>
              <p className="text-sm text-gray-500">📅 {note.date}</p>

              <div className="flex gap-4 mt-3">

                <button
                  onClick = {() => editNote(note)}
                  className="text-blue-600 font-semibold cursor-pointer hover:scale-105"
                >
                  Edit
                </button>

                <button
                  onClick = {() => deleteNote(note.id)}
                  className="text-red-600 font-semibold cursor-pointer hover:scale-105"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
};
