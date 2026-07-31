import UploadArea from "../components/UploadArea";

function UploadDocument() {
  return (
    <div className="page-container">

      <div className="hero-section">
        <h1 className="hero-title">
          Private Offline Document
          Intelligence System
        </h1>

        <p className="hero-subtitle">
          Secure AI Powered Document Processing
        </p>
      </div>

      <div className="upload-card glass-card">
        <UploadArea />
      </div>

    </div>
  );
}

export default UploadDocument;