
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

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    SUMMARY_FOLDER,
    exist_ok=True
)


# =====================================
# Save PDF
# =====================================

def save_pdf(file: UploadFile):

    """
    Save an uploaded PDF into the backend
    uploads folder using an absolute path.
    """

    filename = os.path.basename(
        file.filename
    )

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


    print(
        f"PDF SAVED: {file_path}"
    )


    return file_path


# =====================================
# Save Document Summary
# =====================================

def save_document_summary(
    filename,
    summary,
    keywords
):

    """
    Save the AI-generated document
    summary and keywords as JSON.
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

