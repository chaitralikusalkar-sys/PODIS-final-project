
const API_URL = "http://localhost:8000";


function getAuthHeaders() {

    const token = localStorage.getItem("token");

    if (!token) {

        throw new Error(
            "You are not logged in."
        );

    }

    return {
        Authorization: `Bearer ${token}`,
    };

}


// ========================================
// Get logged-in user's documents
// GET /documents/
// ========================================

export async function getDocuments() {

    const response = await fetch(
        `${API_URL}/documents/`,
        {
            method: "GET",
            headers: {
                ...getAuthHeaders(),
            },
        }
    );


    const data = await response.json();


    if (!response.ok) {

        throw new Error(
            data.detail ||
            "Failed to load documents."
        );

    }


    return data;

}


// ========================================
// Delete a document
// DELETE /documents/{document_id}
// ========================================

export async function deleteDocument(
    documentId
) {

    const response = await fetch(
        `${API_URL}/documents/${documentId}`,
        {
            method: "DELETE",
            headers: {
                ...getAuthHeaders(),
            },
        }
    );


    const data = await response.json();


    if (!response.ok) {

        throw new Error(
            data.detail ||
            "Failed to delete document."
        );

    }


    return data;

}


// ========================================
// View PDF document
// GET /documents/view/{document_id}
// ========================================

export async function viewDocument(
    documentId
) {

    const response = await fetch(
        `${API_URL}/documents/view/${documentId}`,
        {
            method: "GET",
            headers: {
                ...getAuthHeaders(),
            },
        }
    );


    if (!response.ok) {

        let message =
            "Unable to open document.";

        try {

            const data =
                await response.json();

            message =
                data.detail ||
                message;

        } catch {

            // Response was not JSON
        }


        throw new Error(message);

    }


    const blob =
        await response.blob();


    const blobUrl =
        window.URL.createObjectURL(blob);


    window.open(
        blobUrl,
        "_blank",
        "noopener,noreferrer"
    );


    // Release the temporary URL later
    setTimeout(() => {

        window.URL.revokeObjectURL(
            blobUrl
        );

    }, 60000);

}


// ========================================
// Get PDF viewing URL
// ========================================

export function getDocumentViewUrl(
    documentId
) {

    const token =
        localStorage.getItem("token");


    if (!token) {

        return null;

    }


    return `${API_URL}/documents/view/${documentId}`;

}

