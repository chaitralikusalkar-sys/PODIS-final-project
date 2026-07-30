import "../css/CitationCard.css";

function CitationCard({ source }) {

    if (!source) return null;

    return (

        <div className="citation-box">

            <h4>

                📚 Citation

            </h4>

            <div>

                <strong>Document :</strong>

                {source.document}

            </div>

            <div>

                <strong>Page :</strong>

                {source.page}

            </div>

            <div>

                <strong>Chunk :</strong>

                {source.chunk_id}

            </div>

            <div>

                <strong>Source :</strong>

                {source.source}

            </div>

        </div>

    );

}

export default CitationCard;