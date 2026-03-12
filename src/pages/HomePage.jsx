import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import NoteList from '../components/NoteList';

function HomePage({ notes, onDelete, onToggleArchive }) {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const filtered = notes.filter((n) => n.title.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div className="page">
      <div className="page__header">
        <h1>Catatan Aktif</h1>
        <SearchBar placeholder="Cari catatan aktif..." />
      </div>
      <NoteList
        notes={filtered}
        onDelete={onDelete}
        onToggleArchive={onToggleArchive}
        emptyMessage={keyword ? `Tidak ada catatan dengan kata kunci "${keyword}"` : 'Tidak ada catatan'}
      />
    </div>
  );
}

export default HomePage;