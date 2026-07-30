import { useState } from "react";

import { askAI } from "../api/chatApi";


function Chat() {

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);



    const sendMessage = async () => {

        if (!message.trim()) return;


        const userMessage = {
            sender: "user",
            text: message
        };


        setMessages((prev) => [
            ...prev,
            userMessage
        ]);


        setMessage("");

        setLoading(true);


        try {

            const response = await askAI(
                userMessage.text
            );


            const aiMessage = {

                sender: "ai",

                text: response.answer

            };


            setMessages((prev) => [

                ...prev,

                aiMessage

            ]);


        } catch (error) {


            setMessages((prev) => [

                ...prev,

                {
                    sender: "ai",
                    text: error.message
                }

            ]);


        } finally {

            setLoading(false);

        }

    };



    return (

        <div className="chat-page">

            <h2>
                PODIS AI Chat
            </h2>


            <div className="chat-box">

                {
                    messages.map((msg, index) => (

                        <div key={index}>

                            <b>
                                {msg.sender}:
                            </b>

                            {" "}

                            {msg.text}

                        </div>

                    ))
                }


                {
                    loading && (

                        <div>

                            AI is typing... ⌛

                        </div>

                    )
                }


            </div>


            <input

                value={message}

                onChange={(e)=>setMessage(e.target.value)}

                placeholder="Ask something..."

            />


            <button onClick={sendMessage}>

                Send

            </button>


        </div>

    );

}


export default Chat;