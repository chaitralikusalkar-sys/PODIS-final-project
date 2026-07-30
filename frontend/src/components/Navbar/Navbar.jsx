import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "15px",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/"
      >
        Home
      </Link>

      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/dashboard"
      >
        Dashboard
      </Link>

      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/upload"
      >
        Upload
      </Link>

      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/chat"
      >
        AI Chat
      </Link>

      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/documents"
      >
        Documents
      </Link>

      <Link
        style={{ color: "white", textDecoration: "none" }}
        to="/history"
      >
        History
      </Link>
    </nav>
  );
}

export default Navbar;