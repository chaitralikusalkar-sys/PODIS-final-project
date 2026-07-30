import "../styles/CitationDisplay.css";

function CitationDisplay({
  document,
  page,
  confidence,
  citation,
}) {

  if (!citation) return null;

  return (

    <div className="citation-card">

      <div className="citation-header">

        <h2>📚 Citation</h2>

        <span className="citation-score">

          🎯 {confidence}

        </span>

      </div>

      <div className="citation-info">

        <div>

          <strong>📁 Document</strong>

          <p>{document}</p>

        </div>

        <div>

          <strong>📄 Page</strong>

          <p>{page}</p>

        </div>

      </div>

      <div className="citation-text">

        {citation}

      </div>

    </div>

  );

}

export default CitationDisplay;