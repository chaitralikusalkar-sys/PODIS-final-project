import "../css/SummaryCard.css";

function SummaryCard({ summary }) {

    if (!summary) return null;

    return (

        <div className="summary-card">

            <h2>

                📄 AI Summary

            </h2>

            <p>

                {summary}

            </p>

        </div>

    );

}

export default SummaryCard;
