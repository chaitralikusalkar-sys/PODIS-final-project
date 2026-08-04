
import "../css/CitationCard.css";

function CitationCard({ source }) {

    if (!source) return null;   ``

    return (
        <div className="citation-box">

            <h4>
                📚 Citation
            </h4>

            <div className="citation-row">
                <strong>Document:</strong>
                <span>
                    {source.document || source.filename || "Unknown document"}
                </span>
            </div>

            <div className="citation-row">
                <strong>Page:</strong>
                <span>
                    {source.page ?? "N/A"}
                </span>
            </div>

            {source.citation && (
                <div className="citation-row">
                    <strong>Citation:</strong>
                    <span>
                        {source.citation}
                    </span>
                </div>
            )}

            {source.mode && (
                <div className="citation-row">
                    <strong>Mode:</strong>
                    <span>
                        {source.mode}
                    </span>
                </div>
            )}

        </div>
    );
}

export default CitationCard;

