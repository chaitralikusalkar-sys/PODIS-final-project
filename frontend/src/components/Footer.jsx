import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About */}
        <div className="footer-box">
          <h2>PODIS</h2>

          <p>
            Private Offline Document Intelligence System that allows
            secure document upload, OCR, semantic search, and
            AI-powered chatting completely offline.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/help">Help</Link>
          <Link to="/privacy">Privacy</Link>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact</h3>

          <p>Email: podis@gmail.com</p>

          <p>Version: 1.0</p>

          <p>
            © {new Date().getFullYear()} PODIS | Private Offline Document
            Intelligence System
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;