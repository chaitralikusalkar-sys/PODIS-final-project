import "./MessageInput.css";
import { useState } from "react";
import {
  FiPaperclip,
  FiSend,
  FiMic
} from "react-icons/fi";

function MessageInput({ onSend }) {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim()) return;

    onSend(message);

    setMessage("");

  };

  return (

    <div className="message-input-container">

      <button className="icon-btn">

        <FiPaperclip />

      </button>

      <input

        type="text"

        placeholder="Ask anything about your document..."

        value={message}

        onChange={(e)=>setMessage(e.target.value)}

        onKeyDown={(e)=>{

          if(e.key==="Enter"){

            handleSend();

          }

        }}

      />

      <button className="icon-btn">

        <FiMic />

      </button>

      <button

        className="send-btn"

        onClick={handleSend}

      >

        <FiSend/>

      </button>

    </div>

  );

}

export default MessageInput;