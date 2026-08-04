import { useState } from "react";
import API from "../api/axios";import { toast } from "react-toastify";

function UploadArea() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }

    if (selectedFile.size > 15 * 1024 * 1024) {
      toast.error("File size must be less than 15 MB");
      return;
    }

    setFile(selectedFile);
    setProgress(0);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.warning("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);

      await axios.post(
        "http://127.0.0.1:8000/documents/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },

          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) /
                progressEvent.total
            );

            setProgress(percentCompleted);
          },
        }
      );

      toast.success("File uploaded successfully");

      setFile(null);

      setTimeout(() => {
        setProgress(0);
        setUploading(false);
      }, 1000);
    } catch (error) {
  console.log("Upload Error:", error);

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
    console.log("Headers:", error.response.headers);
  }

  toast.error(
    error.response?.data?.detail || "Upload failed"
  );

  setUploading(false);
  setProgress(0);
}
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const droppedFile =
      e.dataTransfer.files[0];

    handleFileSelect(droppedFile);
  };

  return (
    <div className="page-container">
      <div className="glass-card upload-card">

        <div className="hero-section">
          <h1 className="hero-title">
            PODIS AI
          </h1>

          <p className="hero-subtitle">
            Secure Offline PDF Upload &
            Document Intelligence Platform
          </p>
        </div>

        <div
          className="drop-zone"
          onDrop={handleDrop}
          onDragOver={(e) =>
            e.preventDefault()
          }
        >
          <div
            style={{
              fontSize: "70px",
              marginBottom: "15px",
            }}
          >
            📄
          </div>

          <h3>
            Drag & Drop PDF Here
          </h3>

          <p>
            Upload documents for AI
            processing
          </p>

          <label className="upload-label">
            Choose PDF

            <input
              hidden
              type="file"
              accept=".pdf"
              onChange={(e) =>
                handleFileSelect(
                  e.target.files[0]
                )
              }
            />
          </label>
        </div>

        {file && (
          <div className="selected-file">
            <h4>
              Selected File
            </h4>

            <p>{file.name}</p>
          </div>
        )}

        {uploading && (
          <div className="progress-wrapper">
            <progress
              value={progress}
              max="100"
            />

            <p className="progress-text">
              {progress}% Uploaded
            </p>
          </div>
        )}

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
          }}
        >
          <button
            className="primary-btn"
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading
              ? "Uploading..."
              : "Upload Document"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default UploadArea;