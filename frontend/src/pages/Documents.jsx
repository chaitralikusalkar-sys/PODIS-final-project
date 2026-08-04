import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";

import {
    getDocuments,
    deleteDocument,
    viewDocument,
} from "../api/documentsApi";

import "../styles/Documents.css";

function Documents() {

    const [documents, setDocuments] =useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // Load Documents
    // ==========================================

    const loadDocuments = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getDocuments();

            console.log("DOCUMENTS:", data);

            setDocuments(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (err) {

            console.error(err);

            setError(
                err.message ||
                "Unable to load documents."
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadDocuments();

    }, []);

    // ==========================================
    // Delete Document
    // ==========================================

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Delete this document?"
        );

        if (!confirmed) return;

        try {

            await deleteDocument(id);

            setDocuments((prev) =>
                prev.filter(
                    (doc) =>
                        doc.id !== id
                )
            );

        } catch (err) {

            console.error(err);

            alert(
                err.message ||
                "Unable to delete document."
            );

        }

    };

    // ==========================================
    // View Document
    // ==========================================

    const handleView = async (id) => {

        try {

            await viewDocument(id);

        } catch (err) {

            console.error(err);

            alert(
                err.message ||
                "Unable to open document."
            );

        }

    };
    return (
    <div className="documents-page">

        <Sidebar />

        <div className="documents-container">

            <div className="documents-header">
                <h1>My Documents</h1>
                <p>Manage all uploaded PDF documents.</p>
            </div>

            {loading && (
                <div className="loading">
                    Loading documents...
                </div>
            )}

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {!loading && documents.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">📄</div>
                    <h2>No Documents Found</h2>
                    <p>
                        Upload your first PDF to start asking questions.
                    </p>
                </div>
            )}

            {!loading && documents.length > 0 && (

                <div className="documents-grid">

                    {documents.map((doc) => (

                        <div
                            className="document-card"
                            key={doc.id}
                        >

                            <div className="document-icon">
                                📄
                            </div>

                            <h3>
                                {doc.filename}
                            </h3>

                            <div className="document-info">

                                <p>
                                    <strong>ID:</strong> {doc.id}
                                </p>

                                {doc.uploaded_at && (
                                    <p>
                                        <strong>Uploaded:</strong>{" "}
                                        {new Date(
                                            doc.uploaded_at
                                        ).toLocaleString()}
                                    </p>
                                )}

                            </div>

                            <div className="document-actions">

                                <button
                                    className="view-btn"
                                    onClick={() =>
                                        handleView(doc.id)
                                    }
                                >
                                    👁 View
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() =>
                                        handleDelete(doc.id)
                                    }
                                >
                                    🗑 Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    </div>
);
}

export default Documents;