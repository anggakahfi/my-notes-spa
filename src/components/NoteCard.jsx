import { useNavigate } from 'react-router-dom';
import { showFormattedDate } from '../utils/local-data';

function NoteCard({ note, onDelete, onToggleArchive }) {
  const navigate = useNavigate();

  return (
    <div className="note-card" onClick={() => navigate(`/notes/${note.id}`)}>
      <div className="note-card__content">
        <h3 className="note-card__title">{note.title}</h3>
        <p className="note-card__date">{showFormattedDate(note.createdAt)}</p>
        <p className="note-card__body">{note.body}</p>
      </div>
      <div className="note-card__actions" onClick={(e) => e.stopPropagation()}>
        <button className="btn btn--danger" onClick={() => onDelete(note.id)}>Hapus</button>
        <button className="btn btn--archive" onClick={() => onToggleArchive(note.id)}>
          {note.archived ? 'Aktifkan' : 'Arsipkan'}
        </button>
      </div>
    </div>
  );
}

export default NoteCard;