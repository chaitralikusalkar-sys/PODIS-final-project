import json
import os
import shutil

from fastapi import UploadFile

UPLOAD_FOLDER = "uploads"
SUMMARY_FOLDER = "processed/summaries"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(SUMMARY_FOLDER, exist_ok=True)


def save_pdf(file: UploadFile):
    """
    Save an uploaded PDF to the uploads folder.
    """
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return file_path


def save_document_summary(filename, summary, keywords):
    """
    Save the AI-generated document summary and keywords as a JSON file.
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
            ensure_ascii=False,
        )

    return path