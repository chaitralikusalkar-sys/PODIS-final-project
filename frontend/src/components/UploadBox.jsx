import "./UploadBox.css";
import { FiUploadCloud } from "react-icons/fi";
import { useRef } from "react";
import { uploadPDF } from "../services/api";

function UploadBox({ onUploadSuccess }) {

  const fileInputRef = useRef(null);

  const handleBrowse = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {

    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    try {

      const result = await uploadPDF(file);

      alert("PDF uploaded successfully!");

      onUploadSuccess(result);

    } catch (error) {

      console.error(error);

      alert("Upload failed.");

    }

  };

  return (

    <div className="upload-box">

      <FiUploadCloud className="upload-icon" />

      <h2>Drag & Drop your PDF here</h2>

      <p>or</p>

      <button
        className="browse-btn"
        onClick={handleBrowse}
      >
        Browse Files
      </button>

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

    </div>

  );
}

export default UploadBox;