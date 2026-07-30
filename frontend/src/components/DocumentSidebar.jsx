import { useEffect, useState } from "react";
import "../styles/DocumentSidebar.css";

const BASE_URL = "http://127.0.0.1:8000";

function DocumentSidebar({
  selectedDocument,
  setSelectedDocument,
}) {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  async function fetchDocuments() {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${BASE_URL}/documents/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch documents");
      }

      setDocuments(data);

      if (data.length > 0) {
        setSelectedDocument(data[0]);
      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }

  return (

    <aside className="document-sidebar">

      <div className="sidebar-header">

        <div>

          <h2>📁 Documents</h2>

          <p>Your Uploaded PDFs</p>

        </div>

        <span className="file-count">
          {documents.length}
        </span>

      </div>

      {loading && (

        <div className="sidebar-message">
          ⏳ Loading documents...
        </div>

      )}

      {!loading && documents.length === 0 && (

        <div className="sidebar-message">
          📄 No documents uploaded.
        </div>

      )}

      <div className="document-list">

        {documents.map((doc) => (

          <div
            key={doc.id}
            className={
              selectedDocument?.id === doc.id
                ? "document-item active"
                : "document-item"
            }
            onClick={() => setSelectedDocument(doc)}
          >

            <div className="document-icon">
              📄
            </div>

            <div className="document-info">

              <h4>{doc.filename}</h4>

              <p>{doc.status}</p>

            </div>

          </div>

        ))}

      </div>

    </aside>

  );

}

export default DocumentSidebar;