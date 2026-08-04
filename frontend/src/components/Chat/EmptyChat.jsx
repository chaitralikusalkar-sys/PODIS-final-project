import "./EmptyChat.css";
import { FaRobot } from "react-icons/fa";
import SuggestedQuestions from "./SuggestedQuestions";

function EmptyChat() {
  return (
    <div className="empty-chat">

      <div className="empty-content">

        {/* AI Logo */}

        <div className="assistant-logo">
          <FaRobot />
        </div>

        <span className="ai-badge">
          Offline • Private • Secure
        </span>

        <h1>Welcome to PODIS AI</h1>

        <h2>Your Intelligent Offline Document Assistant</h2>

        <p>
          Upload PDFs, search information instantly, generate notes,
          summarize documents, explain concepts and chat with your files
          using AI — completely offline and securely.
        </p>

        <SuggestedQuestions />

      </div>

    </div>
  );
}

export default EmptyChat;