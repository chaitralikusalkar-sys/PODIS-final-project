import "./Help.css";

function Help() {
  return (
    <div className="help-page">

      {/* Header */}

      <div className="help-header">

        <h1>❓ Help Center</h1>

        <p>
          Need assistance? Here are answers to the most common questions
          about PODIS AI.
        </p>

      </div>

      {/* FAQ Cards */}

      <div className="faq-container">

        <div className="faq-card">
          <h3>📄 How do I upload a PDF?</h3>
          <p>
            Navigate to the Upload page, click <strong>Browse Files</strong>,
            and select your PDF document. PODIS will process it automatically.
          </p>
        </div>

        <div className="faq-card">
          <h3>🤖 How does PODIS answer my questions?</h3>
          <p>
            PODIS extracts text from your PDF using OCR, stores document
            embeddings in FAISS, and uses an AI model to generate accurate,
            context-aware responses.
          </p>
        </div>

        <div className="faq-card">
          <h3>🔒 Is my data secure?</h3>
          <p>
            Yes. PODIS is designed to work completely offline, so your
            documents never leave your computer.
          </p>
        </div>

        <div className="faq-card">
          <h3>⚡ Which file formats are supported?</h3>
          <p>
            Currently, PODIS supports PDF documents. Future versions will
            include DOCX, TXT and image-based documents.
          </p>
        </div>

      </div>

      {/* Contact Section */}

      <div className="support-card">

        <h2>📧 Contact Support</h2>

        <p>
          Still have questions? Reach out to the PODIS development team.
        </p>

        <div className="contact-grid">

          <div>
            <span>Email</span>
            <h4>podis.ai@gmail.com</h4>
          </div>

          <div>
            <span>Response Time</span>
            <h4>Within 24 Hours</h4>
          </div>

          <div>
            <span>Version</span>
            <h4>v1.0.0</h4>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Help;