import { useState } from "react";
import { documents } from "../data/documents";
import { FaFilePdf, FaFileWord, FaFileAlt } from "react-icons/fa";

function MyDocuments() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const uploadedFile = JSON.parse(
  localStorage.getItem("uploadedFile")
);

const allDocuments = uploadedFile
  ? [...documents, uploadedFile]
  : documents;

const [docs, setDocs] = useState(allDocuments);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (confirmDelete) {
      setDocs(docs.filter((doc) => doc.id !== id));
    }
  };

  const filteredDocs = docs.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "ALL" || doc.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container">
      <h1 className="page-title">My Documents</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{docs.length}</h2>
          <p>Total Documents</p>
        </div>

        <div className="stat-card">
          <h2>
            {docs.filter((d) => d.type === "PDF").length}
          </h2>
          <p>PDF Files</p>
        </div>

        <div className="stat-card">
          <h2>
            {docs.filter((d) => d.type === "DOCX").length}
          </h2>
          <p>DOCX Files</p>
        </div>

        <div className="stat-card">
          <h2>4.3 MB</h2>
          <p>Total Storage</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search Documents..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <select
        className="filter-select"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="ALL">All Files</option>
        <option value="PDF">PDF</option>
        <option value="DOCX">DOCX</option>
        <option value="TXT">TXT</option>
      </select>

      <br />
      <br />

      {filteredDocs.length === 0 ? (
        <div className="empty-state">
          <h3>No Documents Found</h3>
        </div>
      ) : (
        filteredDocs.map((doc) => (
          <div className="document-card" key={doc.id}>
            <div>
              {doc.type === "PDF" ? (
                <FaFilePdf size={40} />
              ) : doc.type === "DOCX" ? (
                <FaFileWord size={40} />
              ) : (
                <FaFileAlt size={40} />
              )}

              <h3>{doc.name}</h3>

              <p className={`type-badge ${doc.type.toLowerCase()}`}>
                {doc.type}
              </p>

              <p>Size: {doc.size}</p>
              <p>Date: {doc.date}</p>
            </div>

            <div className="actions">
              <button
                className="view-btn"
                onClick={() => alert("Preview Page")}
              >
                View
              </button>

              <button
                className="download-btn"
                onClick={() => alert("Download Started")}
              >
                Download
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(doc.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyDocuments;