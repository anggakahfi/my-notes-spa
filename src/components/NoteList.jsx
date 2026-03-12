import NoteCard from './NoteCard';

function NoteList({ notes, onDelete, onToggleArchive, emptyMessage }) {
  if (!notes.length) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} onToggleArchive={onToggleArchive} />
      ))}
    </div>
  );
}

export default NoteList;