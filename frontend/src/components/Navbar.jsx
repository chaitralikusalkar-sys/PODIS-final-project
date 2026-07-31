<<<<<<< HEAD
import { Link } from "react-router-dom";
=======
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";
>>>>>>> origin/main

function Navbar() {
  return (
    <nav className="navbar">
<<<<<<< HEAD
      <div className="logo">
        PODIS
      </div>

      <div className="nav-links">
        <Link to="/">Upload</Link>
        <Link to="/documents">My Documents</Link>
      </div>
=======

      <div className="logo">

        <div className="logo-icon">
          🛡️
        </div>

        <div className="logo-text">
          <h2>PODIS</h2>
          <span>Offline AI</span>
        </div>

      </div>

      <ul className="nav-links">

        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-active" : ""
            }
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/ocr"
            className={({ isActive }) =>
              isActive ? "nav-active" : ""
            }
          >
            OCR
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? "nav-active" : ""
            }
          >
            History
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "nav-active" : ""
            }
          >
            Settings
          </NavLink>
        </li>

      </ul>

      <div className="profile">

        <span className="user">
          👤 User
        </span>

        <button className="logout-btn">
          Logout
        </button>

      </div>

>>>>>>> origin/main
    </nav>
  );
}

export default Navbar;