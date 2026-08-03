import "./Privacy.css";

function Privacy() {
  return (
    <div className="privacy-page">

      <div className="privacy-header">
        <h1>🔒 Privacy Policy</h1>

        <p>
          PODIS AI is built with privacy as its highest priority.
          Your documents remain on your device and are never uploaded
          to external servers.
        </p>
      </div>

      <div className="privacy-card">

        <h2>📁 Local Processing</h2>

        <p>
          All PDF processing, OCR, semantic search and AI operations
          are performed locally on your computer.
        </p>

      </div>

      <div className="privacy-card">

        <h2>🔐 Data Security</h2>

        <p>
          Your uploaded documents are stored securely on your local
          machine. No personal information is shared with third-party
          services.
        </p>

      </div>

      <div className="privacy-card">

        <h2>🤖 AI Processing</h2>

        <p>
          PODIS AI only analyzes the document that you upload. The
          generated responses are based solely on your documents and
          are not used for training any external AI models.
        </p>

      </div>

      <div className="privacy-card">

        <h2>✅ User Control</h2>

        <p>
          Users have complete control over their uploaded files and can
          remove documents from the system at any time.
        </p>

      </div>

    </div>
  );
}

export default Privacy;