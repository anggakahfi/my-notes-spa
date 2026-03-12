import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getInitialData } from './utils/local-data';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import DetailPage from './pages/DetailPage';
import AddNotePage from './pages/AddNotePage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [notes, setNotes] = useState(getInitialData());

  const addNote = ({ title, body }) => {
    setNotes((prev) => [
      ...prev,
      { id: `notes-${+new Date()}`, title, body, createdAt: new Date().toISOString(), archived: false },
    ]);
  };

  const deleteNote = (id) => setNotes((prev) => prev.filter((n) => n.id !== id));

  const toggleArchive = (id) =>
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, archived: !n.archived } : n)));

  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                notes={notes.filter((n) => !n.archived)}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            }
          />
          <Route
            path="/archive"
            element={
              <ArchivePage
                notes={notes.filter((n) => n.archived)}
                onDelete={deleteNote}
                onToggleArchive={toggleArchive}
              />
            }
          />
          <Route path="/notes/new" element={<AddNotePage onAdd={addNote} />} />
          <Route
            path="/notes/:id"
            element={<DetailPage notes={notes} onDelete={deleteNote} onToggleArchive={toggleArchive} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;