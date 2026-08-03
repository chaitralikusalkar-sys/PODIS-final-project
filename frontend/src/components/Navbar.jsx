import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        PODIS
      </div>

      <ul className="nav-links">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/upload">Upload</Link></li>
  <li><Link to="/chat">Chat</Link></li>

  <li><Link to="/history">History</Link></li>

  <li><Link to="/about">About</Link></li>
  <li><Link to="/help">Help</Link></li>
  <li><Link to="/privacy">Privacy</Link></li>
  <li><Link to="/settings">Settings</Link></li>
  <li><Link to="/profile">Profile</Link></li>
</ul>

      <ThemeToggle />

    </nav>
  );
}

export default Navbar;