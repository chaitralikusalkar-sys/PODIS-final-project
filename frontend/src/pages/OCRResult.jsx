import OCRViewer from "../components/OCRViewer";
import HighlightedText from "../components/HighlightedText";
import CitationDisplay from "../components/CitationDisplay";
import ExportButtons from "../components/ExportButtons";

import "../styles/OCRResult.css";

function OCRResult() {

  const sampleOCR = {
    filename: "Employee_Handbook.pdf",
    page: 1,
    confidence: "98%",
    text:
      "This is sample OCR extracted text. Once the backend OCR API is connected, the extracted text from your PDF will appear here automatically."
  };

  return (

    <div className="ocr-page">

      <div className="ocr-title">
        <h1>📄 OCR Result</h1>
        <p>
          View extracted text from scanned PDF documents.
        </p>
      </div>

      <OCRViewer ocrResult={sampleOCR} />

      <HighlightedText />

      <CitationDisplay
        page={sampleOCR.page}
        confidence={sampleOCR.confidence}
        citation="Employee Handbook.pdf • Paragraph 3"
      />

      <ExportButtons />

    </div>

  );

}

export default OCRResult;