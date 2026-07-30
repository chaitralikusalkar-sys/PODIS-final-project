function ChatMessage({ sender, message }) {

    return (

        <div className={`message ${sender}`}>

            <strong>

                {sender === "user" ? "You" : "AI"}

            </strong>

            <p>

                {message}

            </p>

        </div>

    );

}

export default ChatMessage;