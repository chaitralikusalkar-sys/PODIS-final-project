import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        PODIS
      </div>

      <div className="nav-links">
        <Link to="/">Upload</Link>
        <Link to="/documents">My Documents</Link>
      </div>
    </nav>
  );
}

export default Navbar;