import { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar({
  selectedDocument,
  onSearch,
  loading,
}) {
  const [searchText, setSearchText] = useState("");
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

    // Exact Answer is now the only mode
    onSearch(searchText.trim(), "Exact");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSearch();
    }
  };

  return (
    <div className="search-container">

      {/* Answer Mode */}

      <div className="mode-buttons">

        <button
          type="button"
          className="mode-btn active"
          disabled={loading}
        >
          📄 Exact Answer
        </button>

      </div>

      {/* Search Box */}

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
          type="button"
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