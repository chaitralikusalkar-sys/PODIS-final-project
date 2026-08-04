import json
import os
import shutil

from fastapi import UploadFile

# =====================================
# Base Directory
# =====================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

# =====================================
# Storage Directories
# =====================================

STORAGE_FOLDER = os.path.join(
    BASE_DIR,
    "storage"
)

DOCUMENT_FILE = os.path.join(
    STORAGE_FOLDER,
    "documents.json"
)

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads"
)

SUMMARY_FOLDER = os.path.join(
    BASE_DIR,
    "processed",
    "summaries"
)

# Create folders automatically
os.makedirs(STORAGE_FOLDER, exist_ok=True)
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(SUMMARY_FOLDER, exist_ok=True)


# =====================================
# Document Metadata Functions
# =====================================

def initialize_documents():
    """
    Creates documents.json if it does not exist.
    """
    if not os.path.exists(DOCUMENT_FILE):
        with open(DOCUMENT_FILE, "w", encoding="utf-8") as f:
            json.dump([], f, indent=4)


def load_documents():
    """
    Returns all stored document metadata.
    """
    initialize_documents()

    with open(
        DOCUMENT_FILE,
        "r",
        encoding="utf-8"
    ) as f:
        return json.load(f)


def save_document(document):
    """
    Saves document metadata into documents.json.
    """
    documents = load_documents()

    documents.append(document)

    with open(
        DOCUMENT_FILE,
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(
            documents,
            f,
            indent=4,
            ensure_ascii=False
        )


def delete_document(filename):
    """
    Removes a document's metadata from documents.json.
    """
    documents = load_documents()

    documents = [
        doc
        for doc in documents
        if doc.get("filename") != filename
    ]

    with open(
        DOCUMENT_FILE,
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(
            documents,
            f,
            indent=4,
            ensure_ascii=False
        )


# =====================================
# Save Uploaded PDF
# =====================================

def save_pdf(file: UploadFile):
    """
    Save an uploaded PDF into the uploads folder.
    """

    filename = os.path.basename(file.filename)

    file_path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    with open(
        file_path,
        "wb"
    ) as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    print(f"PDF SAVED: {file_path}")

    return file_path


# =====================================
# Save AI Document Summary
# =====================================

def save_document_summary(
    filename,
    summary,
    keywords
):
    """
    Save AI-generated summary and keywords as JSON.
    """

    output = {
        "filename": filename,
        "summary": summary,
        "keywords": keywords,
    }

    path = os.path.join(
        SUMMARY_FOLDER,
        filename + ".json"
    )

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(
            output,
            f,
            indent=4,
            ensure_ascii=False
        )

    return path