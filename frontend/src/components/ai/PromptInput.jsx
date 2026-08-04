import { useState } from "react";

import "../css/PromptInput.css";

function PromptInput({ sendMessage }) {

    const [text, setText] = useState("");

    const handleSend = () => {

        if (!text.trim()) return;

        sendMessage(text);

        setText("");

    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            handleSend();

        }

    };

    return (

        <div className="prompt-container">

            <button className="icon-btn">

                📎

            </button>

            <textarea

                value={text}

                placeholder="Ask anything about your document..."

                rows={1}

                onChange={(e) => setText(e.target.value)}

                onKeyDown={handleKeyDown}

            />

            <button className="icon-btn">

                🎤

            </button>

            <button

                className="send-btn"

                onClick={handleSend}

            >

                ➤

            </button>

        </div>

    );

}

export default PromptInput;