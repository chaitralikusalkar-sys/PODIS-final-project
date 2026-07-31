
import CitationCard from "./CitationCard";
import "../css/ResponseCard.css";

function ResponseCard({ message }) {

    const copyMessage = () => {
        navigator.clipboard.writeText(message.message);

        alert("Response copied!");
    };

    const formatConfidence = (confidence) => {
        if (confidence === null || confidence === undefined) {
            return "0%";
        }

        const value = String(confidence).trim();

        if (value.endsWith("%")) {
            return value;
        }

        const numericValue = Number(value);

        if (Number.isNaN(numericValue)) {
            return value;
        }

        return `${numericValue}%`;
    };

    return (
        <div
            className={
                message.type === "user"
                    ? "message-row user"
                    : "message-row ai"
            }
        >

            <div className="avatar">
                {message.type === "user" ? "👤" : "🤖"}
            </div>

            <div className="message-box">

                <div className="message-text">
                    {message.message}
                </div>

                {message.type === "ai" && (
                    <>

                        <div className="response-info">

                            <span>
                                Confidence{" "}
                                <strong>
                                    {formatConfidence(message.confidence)}
                                </strong>
                            </span>

                            {message.mode && (
                                <span>
                                    Mode{" "}
                                    <strong>
                                        {message.mode}
                                    </strong>
                                </span>
                            )}

                            <span>
                                {message.time}
                            </span>

                        </div>

                        <div className="response-actions">

                            <button onClick={copyMessage}>
                                📋 Copy
                            </button>

                        </div>

                        {message.sources?.length > 0 && (
                            <CitationCard
                                source={message.sources[0]}
                            />
                        )}

                    </>
                )}

            </div>

        </div>
    );
}

export default ResponseCard;

