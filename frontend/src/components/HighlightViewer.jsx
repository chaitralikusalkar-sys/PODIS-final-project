import "../styles/HighlightViewer.css";

function HighlightViewer({
  highlight,
  document,
  page,
}) {

  if (!highlight) return null;

  return (

    <div className="highlight-card">

      <div className="highlight-header">

        <div>

          <h2>📑 Source Highlight</h2>

          <p>
            Exact text extracted from your uploaded PDF
          </p>

        </div>

        <div className="highlight-page">

          📄 Page {page}

        </div>

      </div>

      <div className="highlight-document">

        📁 {document || "Uploaded Document"}

      </div>

      <div className="highlight-content">

        <blockquote>

          {highlight}

        </blockquote>

      </div>

    </div>

  );

}

export default HighlightViewer;