import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Bin() {
  const navigate = useNavigate();
  const [binNotes, setBinNotes] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("binNotes")) || [];
    setBinNotes(stored);
  }, []);

  const handleRestore = (id) => {
    const note = binNotes.find((n) => n.id === id);
    const currentNotes = JSON.parse(localStorage.getItem("notes")) || [];
    localStorage.setItem("notes", JSON.stringify([...currentNotes, note]));
    const updated = binNotes.filter((n) => n.id !== id);
    setBinNotes(updated);
    localStorage.setItem("binNotes", JSON.stringify(updated));
  };

  const handlePermanentDelete = (id) => {
    if (!window.confirm("Are you sure? This action cannot be undone.")) return;
    const updated = binNotes.filter((n) => n.id !== id);
    setBinNotes(updated);
    localStorage.setItem("binNotes", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-50 via-white to-orange-50 p-6">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">🗑️ Bin</h1>
            <p className="text-gray-600 mt-2">Deleted notes appear here. You can restore or permanently delete them.</p>
          </div>
          <button
            onClick={() => navigate("/home")}
            className="bg-blue-500 text-white px-5 py-2.5 rounded-lg hover:bg-blue-600 hover:shadow-md transition-all duration-300 transform hover:scale-105 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>

      {binNotes.length === 0 ? (
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-gray-500 text-lg">✨ Your bin is empty! All notes are safe.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {binNotes.map((note, index) => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <h2 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">{note.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{note.content}</p>
              <div className="flex justify-end space-x-3 pt-3 border-t border-gray-200">
                <button
                  onClick={() => handleRestore(note.id)}
                  className="text-sm px-3 py-1.5 bg-green-100 text-green-600 hover:bg-green-200 rounded-md transition-all duration-200 font-medium hover:scale-110"
                >
                  ↩️ Restore
                </button>
                <button
                  onClick={() => handlePermanentDelete(note.id)}
                  className="text-sm px-3 py-1.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-md transition-all duration-200 font-medium hover:scale-110"
                >
                  ✕ Delete Forever
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
