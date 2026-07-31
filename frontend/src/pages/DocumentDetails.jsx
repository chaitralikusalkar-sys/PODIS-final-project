import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function DocumentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [document, setDocument] = useState(null);

  useEffect(() => {
    fetchDocument();
  }, []);

  const fetchDocument = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/documents/${id}`
      );

      setDocument(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load document");
    }
  };

  const handleForwardToAI = async () => {
    try {
      await axios.post(
        `http://127.0.0.1:8000/documents/forward/${id}`
      );

      toast.success("Document forwarded to AI");
    } catch (error) {
      console.log(error);
      toast.error("Forward failed");
    }
  };

  if (!document) {
    return (
      <div className="container">
        <div className="glass-card" style={{ padding: "30px" }}>
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  const fileSizeMB = document.file_size
    ? (document.file_size / (1024 * 1024)).toFixed(2)
    : "N/A";

  return (
    <div className="container">
      <div className="glass-card details-card">
        <h1 className="page-title">
          📄 Document Details
        </h1>

        <div className="details-grid">
          <div className="detail-item">
            <span>File Name</span>
            <h3>{document.filename}</h3>
          </div>

          <div className="detail-item">
            <span>ID</span>
            <h3>{document.id}</h3>
          </div>

          <div className="detail-item">
            <span>Type</span>
            <h3>{document.file_type || "PDF"}</h3>
          </div>

          <div className="detail-item">
            <span>File Size</span>
            <h3>{fileSizeMB} MB</h3>
          </div>

          <div className="detail-item">
            <span>Status</span>
            <h3>
              {document.processing_status || "Uploaded"}
            </h3>
          </div>

          <div className="detail-item">
            <span>Upload Date</span>
            <h3>
              {document.upload_date
                ? new Date(
                    document.upload_date
                  ).toLocaleString()
                : "N/A"}
            </h3>
          </div>
        </div>

        <div
          className="actions"
          style={{
            marginTop: "30px",
          }}
        >
          <button
            className="primary-btn"
            onClick={() =>
              window.open(
                `http://127.0.0.1:8000/documents/view/${document.id}`,
                "_blank"
              )
            }
          >
            👁 View
          </button>

          <button
            className="success-btn"
            onClick={() =>
              window.open(
                `http://127.0.0.1:8000/documents/download/${document.id}`
              )
            }
          >
            ⬇ Download
          </button>

          <button
            className="purple-btn"
            onClick={handleForwardToAI}
          >
            🤖 Forward To AI
          </button>

          <button
            className="danger-btn"
            onClick={() =>
              navigate("/documents")
            }
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default DocumentDetails;