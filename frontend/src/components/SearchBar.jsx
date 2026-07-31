<<<<<<< HEAD
function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Documents..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "20px",
      }}
    />
=======
import { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar({
  selectedDocument,
  onSearch,
  loading,
}) {
  const [searchText, setSearchText] = useState("");
  const [mode, setMode] = useState("AI");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (loading) return;

    if (!selectedDocument) {
      setError("Please upload or select a document first.");
      return;
    }

    if (!searchText.trim()) {
      setError("Please enter a question.");
      return;
    }

    setError("");

    onSearch(searchText.trim(), mode);

    // Optional
    // setSearchText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSearch();
    }
  };

  return (
    <div className="search-container">

      <div className="mode-buttons">

        <button
          className={`mode-btn ${
            mode === "AI" ? "active" : ""
          }`}
          onClick={() => setMode("AI")}
        >
          🤖 AI Explanation
        </button>

        <button
          className={`mode-btn ${
            mode === "Exact" ? "active" : ""
          }`}
          onClick={() => setMode("Exact")}
        >
          📄 Exact Answer
        </button>

      </div>

      <div className="search-box">

        <input
  type="text"
  className="search-input"
  placeholder="Ask anything about your uploaded documents..."
  value={searchText}
  disabled={loading}
  onChange={(e) => {
    setSearchText(e.target.value);
    setError("");
  }}
  onKeyDown={handleKeyDown}
/>

        <button
          className="search-btn"
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <>🤖 Thinking...</>
          ) : (
            <>🔍 Ask AI</>
          )}
        </button>

      </div>

      {error && (
        <div className="search-error">
          ❌ {error}
        </div>
      )}

      {selectedDocument && (
        <div className="selected-document">
          📄 Selected Document:
          <strong> {selectedDocument.filename}</strong>
        </div>
      )}

    </div>
>>>>>>> origin/main
  );
}

export default SearchBar;