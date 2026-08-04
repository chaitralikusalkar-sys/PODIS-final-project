import { useState } from "react";

import { uploadDocument } from "../../api/uploadApi";

import "../css/UploadBox.css";

function UploadBox({ onUploadSuccess }) {

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState(null);

    const upload = async () => {

        if (!file) {

            alert("Please choose a PDF document.");

            return;

        }

        setLoading(true);

        try {

            const data = await uploadDocument(file);

            console.log("Upload Response:", data);

            setResult(data);

            // Send data to Dashboard
            if (onUploadSuccess) {

                onUploadSuccess(data);

            }

        }

        catch (error) {

            console.error(error);

            alert("Document upload failed.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-box">

            <div className="upload-icon">

                📄

            </div>

            <h2>

                Upload PDF Document

            </h2>

            <p>

                Upload your PDF to start AI-powered document analysis.

            </p>

            <input

                type="file"

                accept=".pdf"

                onChange={(e) => setFile(e.target.files[0])}

            />

            {

                file && (

                    <div className="selected-file">

                        <strong>Selected:</strong> {file.name}

                    </div>

                )

            }

            <button

                className="upload-btn"

                onClick={upload}

                disabled={loading}

            >

                {

                    loading

                        ? "Processing..."

                        : "Upload Document"

                }

            </button>

            {

                result && (

                    <div className="upload-result">

                        <h3>

                            ✅ Upload Successful

                        </h3>

                        <p>

                            <strong>Document:</strong> {result.filename}

                        </p>

                        <p>

                            <strong>OCR Engine:</strong> {result.ocr_engine}

                        </p>

                        <p>

                            <strong>Total Chunks:</strong> {result.total_chunks}

                        </p>

                        <p>

                            <strong>Embedding Dimension:</strong> {result.embedding_dimension}

                        </p>

                    </div>

                )

            }

        </div>

    );

}

export default UploadBox;