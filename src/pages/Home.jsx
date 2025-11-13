import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [editNote, setEditNote] = useState(null);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.title && !newNote.content) return;

    const note = {
      id: Date.now(),
      ...newNote,
    };
    setNotes([note, ...notes]);
    setNewNote({ title: "", content: "" });
  };

  const handleDeleteNote = (id) => {
    const noteToDelete = notes.find((n) => n.id === id);
    // In a real app, send this note to the Bin page (localStorage, API, etc.)
    localStorage.setItem("binNotes", JSON.stringify([
      ...(JSON.parse(localStorage.getItem("binNotes")) || []),
      noteToDelete,
    ]));
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleEditNote = (note) => {
    setEditNote(note);
    setNewNote({ title: note.title, content: note.content });
  };

  const handleUpdateNote = (e) => {
    e.preventDefault();
    setNotes(
      notes.map((n) =>
        n.id === editNote.id ? { ...n, ...newNote } : n
      )
    );
    setEditNote(null);
    setNewNote({ title: "", content: "" });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 p-6">
      {/* Navbar */}
      <div className="flex justify-between items-center mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">My Notes</h1>
        <div className="space-x-3">
          <button
            onClick={() => navigate("/bin")}
            className="bg-blue-100 text-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-200 hover:shadow-md transition-all duration-300 transform hover:scale-105 font-medium"
          >
            🗑️ Bin
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-red-500 text-white px-5 py-2.5 rounded-lg hover:bg-red-600 hover:shadow-md transition-all duration-300 transform hover:scale-105 font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Add/Edit Note */}
      <form
        onSubmit={editNote ? handleUpdateNote : handleAddNote}
        className="mb-8 bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-up border border-gray-100"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{editNote ? "✏️ Edit Note" : "📝 Create New Note"}</h2>
        <input
          type="text"
          placeholder="Note title..."
          value={newNote.title}
          onChange={(e) =>
            setNewNote({ ...newNote, title: e.target.value })
          }
          className="w-full p-3 mb-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
        />
        <textarea
          placeholder="Write your note here..."
          value={newNote.content}
          onChange={(e) =>
            setNewNote({ ...newNote, content: e.target.value })
          }
          className="w-full p-3 mb-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          rows="4"
        ></textarea>
        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold"
          >
            {editNote ? "💾 Update Note" : "➕ Add Note"}
          </button>
          {editNote && (
            <button
              type="button"
              onClick={() => {
                setEditNote(null);
                setNewNote({ title: "", content: "" });
              }}
              className="bg-gray-300 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-400 transition-all duration-300 font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-gray-500 text-lg">📭 No notes yet. Create your first note above!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note, index) => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <h2 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">{note.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{note.content}</p>
              <div className="flex justify-end space-x-3 pt-3 border-t border-gray-200">
                <button
                  onClick={() => handleEditNote(note)}
                  className="text-sm px-3 py-1.5 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-md transition-all duration-200 font-medium hover:scale-110"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="text-sm px-3 py-1.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-md transition-all duration-200 font-medium hover:scale-110"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
