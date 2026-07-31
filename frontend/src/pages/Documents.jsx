
import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";

import {
    getDocuments,
    deleteDocument,
    viewDocument
} from "../api/documentsApi";

import "../styles/Dashboard.css";


function Documents() {

    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // =====================================
    // Load Documents
    // =====================================

    const loadDocuments = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getDocuments();

            console.log(
                "DOCUMENTS FROM BACKEND:",
                data
            );

            setDocuments(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (err) {

            console.error(
                "DOCUMENT LOAD ERROR:",
                err
            );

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


    // =====================================
    // Delete Document
    // =====================================

    const handleDelete = async (documentId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this document?"
        );

        if (!confirmed) {
            return;
        }


        try {

            await deleteDocument(documentId);

            setDocuments((previous) =>
                previous.filter(
                    (document) =>
                        document.id !== documentId
                )
            );


        } catch (err) {

            console.error(
                "DOCUMENT DELETE ERROR:",
                err
            );

            alert(
                err.message ||
                "Unable to delete document."
            );

        }

    };


    // =====================================
    // View Document
    // =====================================

    const handleView = async (documentId) => {

        try {

            await viewDocument(documentId);

        } catch (err) {

            console.error(
                "DOCUMENT VIEW ERROR:",
                err
            );

            alert(
                err.message ||
                "Unable to open document."
            );

        }

    };


    // =====================================
    // UI
    // =====================================

    return (

        <div
            className="dashboard"
            style={{
                minHeight: "100vh",
                height: "100vh",
                overflow: "hidden"
            }}
        >

            {/* Sidebar */}

            <Sidebar />


            {/* Main Content */}

            <main
                className="dashboard-content"
                style={{
                    height: "100vh",
                    overflowY: "auto",
                    overflowX: "hidden",
                    boxSizing: "border-box",
                    paddingBottom: "50px"
                }}
            >


                {/* Header */}

                <div className="welcome-section">

                    <h2>
                        Documents
                    </h2>

                    <p>
                        Manage your uploaded PDF documents.
                    </p>

                </div>


                {/* Error */}

                {error && (

                    <div
                        style={{
                            background:
                                "rgba(220, 38, 38, 0.15)",
                            border:
                                "1px solid rgba(248, 113, 113, 0.3)",
                            color: "#fca5a5",
                            padding: "16px",
                            borderRadius: "12px",
                            marginBottom: "25px"
                        }}
                    >
                        ❌ {error}
                    </div>

                )}


                {/* Documents Section */}

                <div className="project-statistics">

                    {/* Section Header */}

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "25px",
                            gap: "15px"
                        }}
                    >

                        <h3 style={{ margin: 0 }}>
                            Your Documents
                        </h3>

                        <span
                            style={{
                                color: "#8fc5ff",
                                fontSize: "14px",
                                flexShrink: 0
                            }}
                        >
                            {documents.length} document
                            {documents.length !== 1
                                ? "s"
                                : ""}
                        </span>

                    </div>


                    {/* Loading */}

                    {loading && (

                        <div
                            style={{
                                textAlign: "center",
                                padding: "60px 20px",
                                color: "#9eb2d0"
                            }}
                        >

                            <div
                                style={{
                                    fontSize: "35px",
                                    marginBottom: "15px"
                                }}
                            >
                                ⏳
                            </div>

                            <p>
                                Loading your documents...
                            </p>

                        </div>

                    )}


                    {/* Empty State */}

                    {!loading &&
                        !error &&
                        documents.length === 0 && (

                            <div
                                style={{
                                    textAlign: "center",
                                    padding: "60px 20px"
                                }}
                            >

                                <div
                                    style={{
                                        fontSize: "55px",
                                        marginBottom: "15px"
                                    }}
                                >
                                    📄
                                </div>

                                <h2
                                    style={{
                                        marginBottom: "10px"
                                    }}
                                >
                                    No documents yet
                                </h2>

                                <p
                                    style={{
                                        color: "#8fa8c9",
                                        margin: 0
                                    }}
                                >
                                    Upload a PDF document
                                    to start using PODIS.
                                </p>

                            </div>

                        )}


                    {/* Document List */}

                    {!loading &&
                        !error &&
                        documents.length > 0 && (

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "12px",
                                    width: "100%"
                                }}
                            >

                                {documents.map(
                                    (document) => (

                                        <div
                                            key={document.id}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: "20px",
                                                padding: "18px",
                                                borderRadius: "14px",
                                                background:
                                                    "rgba(37, 99, 235, 0.08)",
                                                border:
                                                    "1px solid rgba(147, 197, 253, 0.12)",
                                                width: "100%",
                                                boxSizing: "border-box",
                                                flexWrap: "nowrap"
                                            }}
                                        >

                                            {/* File Information */}

                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "15px",
                                                    minWidth: 0,
                                                    flex: "1 1 auto"
                                                }}
                                            >

                                                <div
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                        minWidth: "48px",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        borderRadius: "12px",
                                                        background:
                                                            "rgba(37, 99, 235, 0.2)",
                                                        fontSize: "23px"
                                                    }}
                                                >
                                                    📄
                                                </div>


                                                <div
                                                    style={{
                                                        minWidth: 0,
                                                        overflow: "hidden"
                                                    }}
                                                >

                                                    <h4
                                                        style={{
                                                            margin:
                                                                "0 0 5px",
                                                            color:
                                                                "white",
                                                            overflow:
                                                                "hidden",
                                                            textOverflow:
                                                                "ellipsis",
                                                            whiteSpace:
                                                                "nowrap"
                                                        }}
                                                    >
                                                        {
                                                            document.filename
                                                        }
                                                    </h4>

                                                    <span
                                                        style={{
                                                            color:
                                                                "#8fa8c9",
                                                            fontSize:
                                                                "13px"
                                                        }}
                                                    >
                                                        {
                                                            document.file_type ||
                                                            "PDF Document"
                                                        }
                                                    </span>

                                                </div>

                                            </div>


                                            {/* Status */}

                                            <span
                                                style={{
                                                    flexShrink: 0,
                                                    padding:
                                                        "6px 12px",
                                                    borderRadius:
                                                        "20px",
                                                    background:
                                                        "rgba(34, 197, 94, 0.12)",
                                                    color:
                                                        "#86efac",
                                                    fontSize:
                                                        "13px",
                                                    fontWeight:
                                                        "600"
                                                }}
                                            >
                                                {
                                                    document.status ||
                                                    "Uploaded"
                                                }
                                            </span>


                                            {/* Actions */}

                                            <div
                                                style={{
                                                    display:
                                                        "flex",
                                                    gap: "8px",
                                                    flexShrink: 0,
                                                    alignItems:
                                                        "center"
                                                }}
                                            >

                                                {/* View */}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleView(
                                                            document.id
                                                        )
                                                    }
                                                    title="View PDF"
                                                    style={{
                                                        border:
                                                            "1px solid rgba(96, 165, 250, 0.3)",
                                                        background:
                                                            "rgba(37, 99, 235, 0.15)",
                                                        color:
                                                            "#93c5fd",
                                                        padding:
                                                            "9px 12px",
                                                        borderRadius:
                                                            "9px",
                                                        cursor:
                                                            "pointer",
                                                        fontSize:
                                                            "16px"
                                                    }}
                                                >
                                                    👁
                                                </button>


                                                {/* Delete */}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(
                                                            document.id
                                                        )
                                                    }
                                                    title="Delete document"
                                                    style={{
                                                        border:
                                                            "1px solid rgba(248, 113, 113, 0.25)",
                                                        background:
                                                            "rgba(220, 38, 38, 0.12)",
                                                        color:
                                                            "#fca5a5",
                                                        padding:
                                                            "9px 12px",
                                                        borderRadius:
                                                            "9px",
                                                        cursor:
                                                            "pointer",
                                                        fontSize:
                                                            "16px"
                                                    }}
                                                >
                                                    🗑
                                                </button>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        )}

                </div>

            </main>

        </div>

    );

}


export default Documents;

