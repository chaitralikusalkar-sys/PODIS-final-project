import "./ChatMessage.css";
import { FiCopy } from "react-icons/fi";
import { FaRobot, FaUser } from "react-icons/fa";

function ChatMessage({ sender, text, sources = [] }) {

  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const copyText = () => {
    navigator.clipboard.writeText(text);
  };

  return (

    <div className={`chat-message ${sender}`}>

      {sender === "bot" && (
        <div className="avatar bot-avatar">
          <FaRobot />
        </div>
      )}

      <div className="message-content">

        <div className="message-header">

          <span className="sender-name">
            {sender === "bot" ? "PODIS AI" : "You"}
          </span>

          <span className="message-time">
            {currentTime}
          </span>

        </div>

        <div className="message-bubble">
          {text}
        </div>

        {/* Show retrieved document sources */}
        {
          sender === "bot" &&
          sources &&
          sources.length > 0 && (

            <div className="sources-container">

              <h4>📄 Sources</h4>

              {
                sources.map((source, index) => (

                  <div
                    key={index}
                    className="source-box"
                  >
                    {source}
                  </div>

                ))
              }

            </div>

          )
        }

        {
          sender === "bot" && (

            <button
              className="copy-btn"
              onClick={copyText}
            >
              <FiCopy />
              Copy
            </button>

          )
        }

      </div>

      {
        sender === "user" && (
          <div className="avatar user-avatar">
            <FaUser />
          </div>
        )
      }

    </div>

  );

}

export default ChatMessage;