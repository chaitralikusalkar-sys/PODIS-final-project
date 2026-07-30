import { useState } from "react";
import "../styles/OCRViewer.css";

function OCRViewer({ ocrResult }) {
  const [copied, setCopied] = useState(false);

  if (!ocrResult) {
    return (
      <div className="ocr-card empty-ocr">

        <div className="ocr-icon">📄</div>

        <h2>OCR Viewer</h2>

        <p>
          Upload a document and run OCR to view the extracted text.
        </p>

      </div>
    );
  }

  const copyText = async () => {
    await navigator.clipboard.writeText(ocrResult.text);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="ocr-card">

      <div className="ocr-header">

        <div>

          <h2>📄 OCR Result</h2>

          <p className="ocr-subtitle">
            Extracted text from your document
          </p>

        </div>

        <button
          className="copy-btn"
          onClick={copyText}
        >
          {copied ? "✅ Copied" : "📋 Copy"}
        </button>

      </div>

      <div className="ocr-info">

        <span className="badge">
          📄 {ocrResult.filename || "Unknown PDF"}
        </span>

        <span className="badge">
          📑 Page {ocrResult.page || 1}
        </span>

        <span className="badge">
          🎯 {ocrResult.confidence || "100%"}
        </span>

      </div>

      <div className="ocr-text">

        <pre>{ocrResult.text}</pre>

      </div>

    </div>
  );
}

export default OCRViewer;