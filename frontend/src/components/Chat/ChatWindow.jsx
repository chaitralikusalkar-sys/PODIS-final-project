import "./ChatWindow.css";
import { useState } from "react";

import EmptyChat from "./EmptyChat";
import ChatMessage from "./ChatMessage";
import MessageInput from "./MessageInput";

import Button from "../ui/Button/Button";

import { askQuestion } from "../../services/api";
import { exportChatToPDF } from "../../services/pdfExport";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
      },
    ]);

    setLoading(true);

    try {
      const response = await askQuestion(text);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: response.answer,
          sources: response.sources,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry! Something went wrong while contacting the AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window">

      {/* Chat Header */}
      <div className="chat-toolbar">

        <h2>AI Chat</h2>

        <Button
          variant="primary"
          onClick={() => exportChatToPDF(messages)}
        >
          📄 Export PDF
        </Button>

      </div>

      {/* Messages */}

      <div className="messages-container">

        {messages.length === 0 ? (
          <EmptyChat />
        ) : (
          messages.map((msg, index) => (
            <ChatMessage
              key={index}
              sender={msg.sender}
              text={msg.text}
              sources={msg.sources}
            />
          ))
        )}

        {loading && (
          <ChatMessage
            sender="bot"
            text="PODIS AI is thinking..."
          />
        )}

      </div>

      {/* Input */}

      <div className="input-area">

        <MessageInput
          onSend={handleSend}
        />

      </div>

    </div>
  );
}

export default ChatWindow;