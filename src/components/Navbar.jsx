import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">📝 CatatanKu</Link>
      <div className="navbar__links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Catatan</NavLink>
        <NavLink to="/archive" className={({ isActive }) => isActive ? 'active' : ''}>Arsip</NavLink>
        <NavLink to="/notes/new" className="btn-add">+ Tambah</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;