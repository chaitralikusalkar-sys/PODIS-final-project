import { useLocation } from "react-router-dom";

function DocumentPreview() {
  const location = useLocation();

  const document = location.state?.document;

  if (!document) {
    return (
      <div className="container">
        <div
          className="glass-card"
          style={{
            padding: "40px",
            textAlign: "center",
          }}
        >
          <h2>No Document Selected</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div
        className="glass-card"
        style={{ padding: "30px" }}
      >
        <h1 className="page-title">
          📄 PDF Preview
        </h1>

        <p
          className="page-subtitle"
          style={{
            marginBottom: "20px",
            color: "#94a3b8",
          }}
        >
          {document.name}
        </p>

        <iframe
          src={`http://localhost:8000/uploads/${document.name}`}
          title="PDF Preview"
          className="preview-frame"
        />
      </div>
    </div>
  );
}

export default DocumentPreview;