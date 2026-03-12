import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import NoteList from '../components/NoteList';

function ArchivePage({ notes, onDelete, onToggleArchive }) {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const filtered = notes.filter((n) => n.title.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div className="page">
      <div className="page__header">
        <h1>Arsip</h1>
        <SearchBar placeholder="Cari arsip..." />
      </div>
      <NoteList
        notes={filtered}
        onDelete={onDelete}
        onToggleArchive={onToggleArchive}
        emptyMessage={keyword ? `Tidak ada arsip dengan kata kunci "${keyword}"` : 'Arsip kosong'}
      />
    </div>
  );
}

export default ArchivePage;