import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <h1>404</h1>
      <p>Halaman tidak ditemukan.</p>
      <Link to="/" className="btn btn--primary">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFoundPage;