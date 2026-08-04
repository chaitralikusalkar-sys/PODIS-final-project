import "./ChatHeader.css";
import {
  FaRobot,
  FaCircle,
  FaTrash,
  FaDownload,
  FaFilePdf
} from "react-icons/fa";

function ChatHeader() {
  return (
    <header className="chat-header">

      {/* Left Side */}

      <div className="chat-info">

        <div className="chat-avatar">
          <FaRobot />
        </div>

        <div>

          <h2>PODIS AI Assistant</h2>

          <div className="chat-status">

            <FaCircle className="status-dot" />

            <span>Online</span>

            <span className="separator">•</span>

            <FaFilePdf />

            <span>Research_Paper.pdf</span>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="chat-actions">

        <button>

          <FaDownload />

          Export

        </button>

        <button>

          <FaTrash />

          Clear Chat

        </button>

      </div>

    </header>
  );
}

export default ChatHeader;