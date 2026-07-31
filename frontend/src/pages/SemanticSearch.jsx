import { useState } from "react";

import "../styles/SemanticSearch.css";

import SearchBar from "../components/SearchBar";
import SearchResults from "../components/SearchResults";
import DocumentSidebar from "../components/DocumentSidebar";
import ChatHistory from "../components/ChatHistory";

import { searchDocument } from "../services/searchAPI";

function SemanticSearch() {

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [history, setHistory] = useState([]);

  const handleSearch = async (question, mode) => {

    setLoading(true);

    try {

      const data = await searchDocument(question, mode);

      setSearchResult(data);

      setHistory((prev) => [
        {
          question,
          answer: data.answer,
        },
        ...prev,
      ]);

    } catch (error) {

      alert(error.message);

    }

    setLoading(false);

  };

  return (

    <div className="semantic-container">

      <DocumentSidebar
        selectedDocument={selectedDocument}
        setSelectedDocument={setSelectedDocument}
      />

      <div className="semantic-content">

        {/* Hero */}

        <section className="hero-section">

          <h1>🛡️ PODIS AI Workspace</h1>

          <p>
            Ask questions from your uploaded documents with
            offline AI, exact citations, and source highlights.
          </p>

        </section>

        {/* Search */}

        <section className="search-section">

          <SearchBar
            selectedDocument={selectedDocument}
            onSearch={handleSearch}
            loading={loading}
          />

        </section>

        {/* Results */}

        <section className="results-section">

          <SearchResults
            searchResult={searchResult}
          />

        </section>

        {/* Recent Questions */}

        <section className="history-section">

          <ChatHistory history={history} />

        </section>

      </div>

    </div>

  );

}

export default SemanticSearch;