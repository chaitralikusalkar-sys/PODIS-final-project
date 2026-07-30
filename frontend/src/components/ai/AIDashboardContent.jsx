import "../css/AIDashboardContent.css";

function AIDashboardContent({ onSelectPrompt }) {

    const cards = [

        {
            title: "📄 Summarize",
            description: "Generate a concise summary of the uploaded document.",
            prompt: "Summarize this document."
        },

        {
            title: "🔑 Keywords",
            description: "Extract important keywords from the document.",
            prompt: "Extract the important keywords."
        },

        {
            title: "❓ Ask AI",
            description: "Ask any question related to the uploaded document.",
            prompt: "What is the main topic of this document?"
        },

        {
            title: "📝 Generate Questions",
            description: "Generate interview or practice questions.",
            prompt: "Generate important questions from this document."
        }

    ];

    return (

        <div className="dashboard">

            <div className="dashboard-title">

                <h2>Welcome 👋</h2>

                <p>

                    Choose one of the AI tools below or type your own prompt.

                </p>

            </div>

            <div className="dashboard-grid">

                {

                    cards.map((card,index)=>(

                        <div

                            key={index}

                            className="dashboard-card"

                            onClick={()=>onSelectPrompt(card.prompt)}

                        >

                            <h3>

                                {card.title}

                            </h3>

                            <p>

                                {card.description}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default AIDashboardContent;