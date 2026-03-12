import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddNotePage({ onAdd }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const remaining = 50 - title.length;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAdd({ title, body });
    navigate('/');
  };

  return (
    <div className="page add-page">
      <h1>Tambah Catatan</h1>
      <form className="add-form" onSubmit={onSubmit}>
        <div className="add-form__field">
          <span className={`char-count ${remaining < 10 ? 'char-count--warn' : ''}`}>
            Sisa: {remaining}
          </span>
          <input
            className="add-form__title"
            type="text"
            placeholder="Judul catatan..."
            value={title}
            onChange={(e) => e.target.value.length <= 50 && setTitle(e.target.value)}
            required
          />
        </div>
        <textarea
          className="add-form__body"
          placeholder="Isi catatan..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
        <div className="add-form__actions">
          <button type="button" className="btn btn--cancel" onClick={() => navigate(-1)}>Batal</button>
          <button type="submit" className="btn btn--primary">Simpan</button>
        </div>
      </form>
    </div>
  );
}

export default AddNotePage;