
import { useNavigate } from "react-router-dom";

function QuickAccess() {

    const navigate = useNavigate();

    const openAIChat = () => {
        navigate("/chat");
    };

const openDocuments = () => {
    navigate("/documents");
};

    return (

        <div className="quick-access">

            <h3>
                Quick Access
            </h3>

            <button onClick={openAIChat}>
                🤖 Open AI Chat
            </button>

            <button onClick={openDocuments}>
                📄 View Documents
            </button>

        </div>

    );
}

export default QuickAccess;

