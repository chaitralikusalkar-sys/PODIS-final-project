import ChatMessage from "./ChatMessage";

function ChatWindow({ messages }) {

    return (

        <div>

            {

                messages.map((msg, index) => (

                    <ChatMessage

                        key={index}

                        sender={msg.sender}

                        message={msg.message}

                    />

                ))

            }

        </div>

    );

}

export default ChatWindow;