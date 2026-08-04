from fastapi import APIRouter, UploadFile, File
import os
import shutil

from services.extractor import extract_text

router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("")
async def upload_file(file: UploadFile = File(...)):
    try:
        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        extracted_text = extract_text(file_path)

        return {
            "success": True,
            "filename": file.filename,
            "text": extracted_text
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }