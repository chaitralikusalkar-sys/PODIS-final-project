import { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar({
  search = "",
  setSearch,
  selectedDocument,
  onSearch,
  loading = false,
}) {
  const [searchText, setSearchText] = useState(search);
  const [mode, setMode] = useState("AI");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (loading) return;

    // Old search support
    if (!selectedDocument && setSearch) {
      setSearch(searchText);
      return;
    }

    if (!selectedDocument) {
      setError("Please upload or select a document first.");
      return;
    }

    if (!searchText.trim()) {
      setError("Please enter a question.");
      return;
    }

    setError("");

    if (onSearch) {
      onSearch(searchText.trim(), mode);
    }

    if (setSearch) {
      setSearch(searchText);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <div className="mode-buttons">
        <button
          className={`mode-btn ${mode === "AI" ? "active" : ""}`}
          onClick={() => setMode("AI")}
        >
          🤖 AI Explanation
        </button>

        <button
          className={`mode-btn ${mode === "Exact" ? "active" : ""}`}
          onClick={() => setMode("Exact")}
        >
          📄 Exact Answer
        </button>
      </div>

      {/* Search Box */}

      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Search documents or ask AI..."
          value={searchText}
          disabled={loading}
          onChange={(e) => {
            setSearchText(e.target.value);
            if (setSearch) {
              setSearch(e.target.value);
            }
            setError("");
          }}
          onKeyDown={handleKeyDown}
        />

        <button
          type="button"
          className="search-btn"
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? "🤖 Thinking..." : "🔍 Search"}
        </button>
      </div>

      {/* Error */}

      {error && (
        <div className="search-error">
          ❌ {error}
        </div>
      )}

      {/* Selected Document */}

      {selectedDocument && (
        <div className="selected-document">
          📄 Selected Document:
          <strong> {selectedDocument.filename}</strong>
        </div>
      )}
    </div>
  );
}

export default SearchBar;