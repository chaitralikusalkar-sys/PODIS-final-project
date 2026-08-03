import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>PODIS</h2>
          <p>
            Offline Document Assistant that allows secure
            document upload, OCR, semantic search and AI-powered
            chatting completely offline.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/help">Help</Link>
          <Link to="/privacy">Privacy</Link>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>

          <p>Email : podis@gmail.com</p>

          <p>Version : 1.0</p>

          <p>© 2026 PODIS</p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;