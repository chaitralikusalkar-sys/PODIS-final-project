import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  FaFilePdf,
  FaFileWord,
  FaFileAlt,
  FaSearch,
} from "react-icons/fa";

import { toast } from "react-toastify";

function MyDocuments() {
  const navigate = useNavigate();

  const [docs, setDocs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("az");

  const [currentPage, setCurrentPage] =
    useState(1);

  const documentsPerPage = 5;

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = () => {
    axios
      .get(
        "http://127.0.0.1:8000/documents/"
      )
      .then((res) => {
        setDocs(res.data);
      })
      .catch((err) => {
        console.log(err);

        toast.error(
          "Failed to load documents"
        );
      });
  };

  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this document?"
      );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/documents/${id}`
      );

      setDocs(
        docs.filter(
          (doc) => doc.id !== id
        )
      );

      toast.success(
        "Document deleted"
      );
    } catch (error) {
      console.log(error);

      toast.error(
        "Delete failed"
      );
    }
  };

  const handleRename = async (
    id,
    currentName
  ) => {
    const newName = prompt(
      "Enter new filename:",
      currentName
    );

    if (!newName) return;

    try {
      await axios.put(
        `http://127.0.0.1:8000/documents/${id}`,
        {
          filename: newName,
        }
      );

      toast.success(
        "Document renamed"
      );

      fetchDocuments();
    } catch (error) {
      console.log(error);

      toast.error(
        "Rename failed"
      );
    }
  };

  const handleForwardToAI =
    async (id) => {
      try {
        await axios.post(
          `http://127.0.0.1:8000/documents/forward/${id}`
        );

        toast.success(
          "Forwarded to AI"
        );
      } catch (error) {
        console.log(error);

        toast.error(
          "Forward failed"
        );
      }
    };

  const filteredDocs = docs.filter(
    (doc) => {
      const filename =
        doc.filename || "";

      const matchesSearch =
        filename
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const extension =
        filename
          .split(".")
          .pop()
          ?.toUpperCase();

      const matchesFilter =
        filter === "ALL" ||
        extension === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    }
  );

  const sortedDocs = [
    ...filteredDocs,
  ].sort((a, b) => {
    if (sortBy === "az") {
      return a.filename.localeCompare(
        b.filename
      );
    }

    if (sortBy === "za") {
      return b.filename.localeCompare(
        a.filename
      );
    }

    return 0;
  });

  const indexOfLastDoc =
    currentPage *
    documentsPerPage;

  const indexOfFirstDoc =
    indexOfLastDoc -
    documentsPerPage;

  const currentDocuments =
    sortedDocs.slice(
      indexOfFirstDoc,
      indexOfLastDoc
    );

  const totalPages = Math.ceil(
    sortedDocs.length /
      documentsPerPage
  );

  return (
    <div className="page-container">
      <h1 className="page-title">
        My Documents
      </h1>

      {/* Stats */}

      <div className="stats-container">
        <div className="glass-stat-card">
          <h2>{docs.length}</h2>
          <p>Total Documents</p>
        </div>

        <div className="glass-stat-card">
          <h2>
            {
              docs.filter((d) =>
                d.filename
                  ?.toLowerCase()
                  .endsWith(".pdf")
              ).length
            }
          </h2>

          <p>PDF Files</p>
        </div>

        <div className="glass-stat-card">
          <h2>
            {
              docs.filter((d) =>
                d.filename
                  ?.toLowerCase()
                  .endsWith(".docx")
              ).length
            }
          </h2>

          <p>DOCX Files</p>
        </div>

        <div className="glass-stat-card">
          <h2>
            {
              docs.filter((d) =>
                d.filename
                  ?.toLowerCase()
                  .endsWith(".txt")
              ).length
            }
          </h2>

          <p>TXT Files</p>
        </div>
      </div>

      {/* Search */}

      <div className="glass-toolbar">
        <div className="search-wrapper">
          <FaSearch />

          <input
            type="text"
            placeholder="Search documents..."
            className="search-input"
            value={search}
            onChange={(e) => {
              setSearch(
                e.target.value
              );

              setCurrentPage(1);
            }}
          />
        </div>

        <select
          className="filter-select"
          value={filter}
          onChange={(e) => {
            setFilter(
              e.target.value
            );

            setCurrentPage(1);
          }}
        >
          <option value="ALL">
            All Files
          </option>

          <option value="PDF">
            PDF
          </option>

          <option value="DOCX">
            DOCX
          </option>

          <option value="TXT">
            TXT
          </option>
        </select>

        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) => {
            setSortBy(
              e.target.value
            );

            setCurrentPage(1);
          }}
        >
          <option value="az">
            Sort A-Z
          </option>

          <option value="za">
            Sort Z-A
          </option>
        </select>
      </div>

      {/* Documents */}

      {currentDocuments.length ===
      0 ? (
        <div className="glass-card empty-state">
          <h1>📂</h1>

          <h3>
            No Documents Found
          </h3>

          <p>
            Upload documents to
            begin.
          </p>
        </div>
      ) : (
        currentDocuments.map((doc) => (
          <div
            className="glass-document-card"
            key={doc.id}
          >
            <div className="doc-info">
              {doc.filename
                ?.toLowerCase()
                .endsWith(".pdf") ? (
                <FaFilePdf
                  size={45}
                />
              ) : doc.filename
                  ?.toLowerCase()
                  .endsWith(
                    ".docx"
                  ) ? (
                <FaFileWord
                  size={45}
                />
              ) : (
                <FaFileAlt
                  size={45}
                />
              )}

              <div>
                <h3>
                  {
                    doc.filename
                  }
                </h3>

                <p>
                  ID: {doc.id}
                </p>

                <p>
                  {
                    doc.file_path
                  }
                </p>
              </div>
            </div>

            <div className="actions">
              <button
                className="primary-btn"
                onClick={() =>
                  window.open(
                    `http://127.0.0.1:8000/documents/view/${doc.id}`,
                    "_blank"
                  )
                }
              >
                View
              </button>

              <button
                className="success-btn"
                onClick={() =>
                  window.open(
                    `http://127.0.0.1:8000/documents/download/${doc.id}`
                  )
                }
              >
                Download
              </button>

              <button
                className="purple-btn"
                onClick={() =>
                  handleRename(
                    doc.id,
                    doc.filename
                  )
                }
              >
                Rename
              </button>

              <button
                className="ai-btn"
                onClick={() =>
                  handleForwardToAI(
                    doc.id
                  )
                }
              >
                AI
              </button>

              <button
                className="danger-btn"
                onClick={() =>
                  handleDelete(
                    doc.id
                  )
                }
              >
                Delete
              </button>

              <button
                className="primary-btn"
                onClick={() =>
                  navigate(
                    `/details/${doc.id}`
                  )
                }
              >
                Details
              </button>
            </div>
          </div>
        ))
      )}

      {/* Pagination */}

      {sortedDocs.length >
        documentsPerPage && (
        <div className="pagination">
          <button
            className="primary-btn"
            disabled={
              currentPage === 1
            }
            onClick={() =>
              setCurrentPage(
                currentPage - 1
              )
            }
          >
            Previous
          </button>

          <span>
            Page {currentPage} of{" "}
            {totalPages}
          </span>

          <button
            className="primary-btn"
            disabled={
              currentPage ===
              totalPages
            }
            onClick={() =>
              setCurrentPage(
                currentPage + 1
              )
            }
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default MyDocuments;