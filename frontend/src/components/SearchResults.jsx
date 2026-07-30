import { useState } from "react";
import HighlightViewer from "./HighlightViewer";
import CitationDisplay from "./CitationDisplay";
import "../styles/SearchResults.css";

function SearchResults({ searchResult }) {

  const [copied, setCopied] = useState(false);

  // Empty State
  if (!searchResult) {
    return (
      <div className="result-card empty-result">

        <div className="empty-icon">
          🚀
        </div>

        <h2>PODIS AI Assistant Ready</h2>

        <p>
          Upload a PDF, select a document, ask a question and receive
          AI-powered answers with exact citations.
        </p>

      </div>
    );
  }

  // Confidence
  const confidence =
    parseInt(searchResult.confidence) || 0;

  const noAnswer =
    confidence === 0 ||
    !searchResult.answer ||
    searchResult.answer.trim() === "";

  let confidenceClass = "low";
  let confidenceText = "Low Confidence";

  if (confidence >= 80) {
    confidenceClass = "high";
    confidenceText = "High Confidence";
  } else if (confidence >= 50) {
    confidenceClass = "medium";
    confidenceText = "Moderate Confidence";
  }

  // Copy
  const copyAnswer = async () => {

    if (noAnswer) return;

    try {

      await navigator.clipboard.writeText(
        searchResult.answer
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error(error);
    }

  };

  return (

    <>

      <div className="result-card">

        <div className="result-header">

          <div>

            <h2>🤖 AI Response</h2>

            <p className="subtitle">
              Generated only from your uploaded documents
            </p>

          </div>

          {!noAnswer && (

            <button
              className="copy-btn"
              onClick={copyAnswer}
            >
              {copied ? "✅ Copied" : "📋 Copy"}
            </button>

          )}

        </div>

        <div className="badges">

          <span className="badge mode">
            {searchResult.mode || "AI"}
          </span>

          <span
            className={`badge confidence ${confidenceClass}`}
          >
            🎯 {searchResult.confidence || "0%"}
          </span>

          <span className="badge page">
            📄 Page {searchResult.page || "-"}
          </span>

        </div>

        {/* Confidence Card */}

        <div className={`confidence-box ${confidenceClass}`}>

          <div className="confidence-top">

            <div className="confidence-icon">

              {confidence >= 80
                ? "🟢"
                : confidence >= 50
                ? "🟡"
                : "🔴"}

            </div>

            <div>

              <h3>{confidenceText}</h3>

              <span>Confidence Score</span>

            </div>

            <div className="confidence-value">
              {searchResult.confidence || "0%"}
            </div>

          </div>

          <div className="progress-bar">

            <div
              className={`progress-fill ${confidenceClass}`}
              style={{
                width: searchResult.confidence || "0%",
              }}
            ></div>

          </div>

        </div>

        {/* Question */}

        <div className="question-box">

          <h3>❓ Question</h3>

          <p>
            {searchResult.question}
          </p>

        </div>

        {/* Answer */}

        {noAnswer ? (

          <div className="no-answer-box">

            <div className="warning-icon">
              ⚠️
            </div>

            <h2>
              Information Not Found
            </h2>

            <p>
              The uploaded documents do not contain enough information
              to answer this question.
            </p>

            <p>
              No external knowledge was used.
            </p>

            <p>
              Please upload another document or ask a different question.
            </p>

          </div>

        ) : (

          <div className="answer-box">

            <h3>💡 AI Answer</h3>

            <p>
              {searchResult.answer}
            </p>

          </div>

        )}

        {/* Citation */}

        {!noAnswer && (

          <CitationDisplay
            document={searchResult.document}
            page={searchResult.page}
            confidence={searchResult.confidence}
            citation={searchResult.citation}
          />

        )}

      </div>

      {/* Highlight */}

      {!noAnswer && (

        <HighlightViewer
          highlight={searchResult.highlight}
          document={searchResult.document}
          page={searchResult.page}
        />

      )}

    </>

  );

}

export default SearchResults;