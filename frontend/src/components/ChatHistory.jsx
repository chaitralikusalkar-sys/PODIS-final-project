import { useState } from "react";
import "../styles/ChatHistory.css";

function ChatHistory() {

  const [history] = useState([

    {
      id: 1,
      question: "Why is education important?",
      time: "2 mins ago",
    },

    {
      id: 2,
      question: "Explain Fundamental Rights",
      time: "10 mins ago",
    },

    {
      id: 3,
      question: "What is Artificial Intelligence?",
      time: "25 mins ago",
    },

    {
      id: 4,
      question: "Difference between AI and ML",
      time: "1 hour ago",
    },

  ]);

  return (

    <div className="chat-history">

      <div className="history-header">

        <h2>🕒 Chat History</h2>

        <span>

          {history.length} Chats

        </span>

      </div>

      {history.length === 0 ? (

        <div className="empty-history">

          No previous searches

        </div>

      ) : (

        <div className="history-list">

          {history.map((item) => (

            <div
              key={item.id}
              className="history-item"
            >

              <div className="history-icon">

                💬

              </div>

              <div className="history-info">

                <h4>

                  {item.question}

                </h4>

                <p>

                  {item.time}

                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default ChatHistory;