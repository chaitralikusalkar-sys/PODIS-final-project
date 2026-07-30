import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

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

    </nav>
  );
}

export default Navbar;