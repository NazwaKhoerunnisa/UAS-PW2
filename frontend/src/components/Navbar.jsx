import { Link } from 'react-router-dom';

// Component sederhana, tidak menerima props
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">📚 Manajemen Tugas Kuliah</h2>
      <div className="navbar-links">
        <Link to="/">Beranda</Link>
        <Link to="/tugas">Tugas</Link>
        <Link to="/mata-kuliah">Mata Kuliah</Link>
      </div>
    </nav>
  );
}

export default Navbar;
