import CitationCard from "./CitationCard";
import "../css/ResponseCard.css";

function ResponseCard({ message }) {

    const copyMessage = () => {

        navigator.clipboard.writeText(message.message);

        alert("Response copied!");

    };

    return (

        <div className={

            message.type === "user"

            ?

            "message-row user"

            :

            "message-row ai"

        }>

            <div className="avatar">

                {message.type === "user" ? "👤" : "🤖"}

            </div>

            <div className="message-box">

                <div className="message-text">

                    {message.message}

                </div>

                {

                    message.type === "ai" &&

                    <>

                        <div className="response-info">

                            <span>

                                Confidence

                                <strong>

                                    {message.confidence}%

                                </strong>

                            </span>

                            <span>

                                {new Date().toLocaleTimeString()}

                            </span>

                        </div>

                        <div className="response-actions">

                            <button

                                onClick={copyMessage}

                            >

                                📋 Copy

                            </button>

                            <button>

                                🔄 Regenerate

                            </button>

                        </div>

                        {

                            message.sources?.length > 0 &&

                            <CitationCard

                                source={message.sources[0]}

                            />

                        }

                    </>

                }

            </div>

        </div>

    );

}

export default ResponseCard;