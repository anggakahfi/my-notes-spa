import { useSearchParams } from 'react-router-dom';

function SearchBar({ placeholder = 'Cari catatan...' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const onChange = (e) => {
    const val = e.target.value;
    if (val) setSearchParams({ keyword: val });
    else setSearchParams({});
  };

  return (
    <input
      className="search-bar"
      type="text"
      placeholder={placeholder}
      value={keyword}
      onChange={onChange}
    />
  );
}

export default SearchBar;