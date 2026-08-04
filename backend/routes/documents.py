
import os

from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from database import get_db
from models import Document
from services.document_service import save_pdf
from services.ai_service import process_pdf
from utils.dependencies import get_current_user


router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)


# =====================================
# Upload Document API
# =====================================

@router.post("/upload")
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    # Save uploaded PDF
    file_path = save_pdf(file)

    # Save document in database
    new_document = Document(
        user_id=user_id,
        filename=file.filename,
        file_path=file_path,
        file_type=file.content_type,
        total_pages=0,
        status="Uploaded"
    )

    db.add(new_document)
    db.commit()
    db.refresh(new_document)

    # Process PDF
    process_pdf(file_path)

    return {
        "message": "Document uploaded successfully",
        "document": {
            "id": new_document.id,
            "filename": new_document.filename,
            "status": new_document.status
        }
    }


# =====================================
# Get User Documents API
# =====================================

@router.get("/")
def get_documents(
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    documents = (
        db.query(Document)
        .filter(Document.user_id == user_id)
        .all()
    )

    return documents


# =====================================
# Delete Document API
# =====================================

@router.delete("/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    document = (
        db.query(Document)
        .filter(
            Document.id == document_id,
            Document.user_id == user_id
        )
        .first()
    )

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    document_name = document.filename
    file_path = document.file_path

    # ---------------------------------
    # Delete PDF file
    # ---------------------------------

    if file_path:

        file_path = os.path.normpath(file_path)

        if os.path.isfile(file_path):

            try:

                os.remove(file_path)

                print(
                    f"PDF DELETED: {file_path}"
                )

            except OSError as error:

                print(
                    f"WARNING: Could not delete PDF: {error}"
                )

    # ---------------------------------
    # Delete database record
    # ---------------------------------

    db.delete(document)
    db.commit()

    print(
        f"DATABASE RECORD DELETED: {document_name}"
    )

    return {
        "message": "Document deleted successfully",
        "filename": document_name
    }


# =====================================
# View PDF API
# =====================================

@router.get("/view/{document_id}")
def view_document(
    document_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    document = (
        db.query(Document)
        .filter(
            Document.id == document_id,
            Document.user_id == user_id
        )
        .first()
    )

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    # ---------------------------------
    # Get stored file path
    # ---------------------------------

    file_path = document.file_path

    if not file_path:

        raise HTTPException(
            status_code=404,
            detail="PDF file path is empty."
        )

    # Normalize Windows path
    file_path = os.path.normpath(file_path)

    # ---------------------------------
    # Debug information
    # ---------------------------------

    print("--------------------------------")
    print("DOCUMENT ID:", document.id)
    print("FILENAME:", document.filename)
    print("DATABASE FILE PATH:", document.file_path)
    print("NORMALIZED FILE PATH:", file_path)
    print("FILE EXISTS:", os.path.isfile(file_path))
    print("--------------------------------")

    # ---------------------------------
    # Check PDF exists
    # ---------------------------------

    if not os.path.isfile(file_path):

        raise HTTPException(
            status_code=404,
            detail="PDF file not found."
        )

    # ---------------------------------
    # Return PDF
    # ---------------------------------

    return FileResponse(
        path=file_path,
        media_type="application/pdf",
        filename=document.filename
    )
