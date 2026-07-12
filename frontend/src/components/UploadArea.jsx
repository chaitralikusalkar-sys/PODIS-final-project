import { useState } from "react";

function UploadArea() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    alert(`${file.name} uploaded successfully`);

    // Temporary Demo Save
    localStorage.setItem(
      "uploadedFile",
      JSON.stringify({
        id: Date.now(),
        name: file.name,
        type: file.name.split(".").pop().toUpperCase(),
        size: `${(file.size / 1024).toFixed(2)} KB`,
        date: new Date().toLocaleDateString(),
      })
    );
  };

  return (
    <div className="upload-box">
      <h2>Upload Document</h2>

      <br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      {file && (
        <p>
          Selected File: <b>{file.name}</b>
        </p>
      )}

      <br />

      <button
        className="view-btn"
        onClick={handleUpload}
      >
        Upload
      </button>
    </div>
  );
}

export default UploadArea;