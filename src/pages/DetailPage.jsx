import { useParams, useNavigate } from 'react-router-dom';
import { showFormattedDate } from '../utils/local-data';
import NotFoundPage from './NotFoundPage';

function DetailPage({ notes, onDelete, onToggleArchive }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find((n) => n.id === id);

  if (!note) return <NotFoundPage />;

  const handleDelete = () => {
    onDelete(note.id);
    navigate('/');
  };

  const handleToggle = () => {
    onToggleArchive(note.id);
    navigate(note.archived ? '/' : '/archive');
  };

  return (
    <div className="page detail-page">
      <button className="btn btn--back" onClick={() => navigate(-1)}>← Kembali</button>
      <h1 className="detail-page__title">{note.title}</h1>
      <p className="detail-page__date">{showFormattedDate(note.createdAt)}</p>
      <p className="detail-page__body">{note.body}</p>
      <div className="detail-page__actions">
        <button className="btn btn--danger" onClick={handleDelete}>Hapus</button>
        <button className="btn btn--archive" onClick={handleToggle}>
          {note.archived ? 'Aktifkan' : 'Arsipkan'}
        </button>
      </div>
    </div>
  );
}

export default DetailPage;