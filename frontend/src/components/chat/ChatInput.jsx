import { useState } from "react";

function ChatInput({ onSend, loading }) {

    const [question, setQuestion] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!question.trim()) return;

        onSend(question);

        setQuestion("");

    };

    return (

        <form onSubmit={handleSubmit}>

            <input

                type="text"

                placeholder="Ask a question..."

                value={question}

                onChange={(e) => setQuestion(e.target.value)}

            />

            <button

                type="submit"

                disabled={loading}

            >

                Send

            </button>

        </form>

    );

}

export default ChatInput;