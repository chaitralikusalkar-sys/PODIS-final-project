from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
import os
import shutil
from fastapi.responses import FileResponse
from app.database.connection import get_db
from app.models.document_model import Document
from app.schemas.document_schema import RenameDocument
from app.services.document_service import get_all_documents



router = APIRouter()

UPLOAD_FOLDER = "app/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # PDF Validation
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    # Read file for size validation
    contents = await file.read()

    file_size = len(contents)

    # 15 MB Validation
    if file_size > 15 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File size must be less than 15 MB"
        )

    # Reset pointer
    file.file.seek(0)

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    document = Document(
        filename=file.filename,
        file_path=file_path,
        file_size=file_size,
        file_type="PDF",
        processing_status="Uploaded"
    )

    db.add(document)
    db.commit()
    db.refresh(document)

    return {
        "message": "File uploaded successfully",
        "document_id": document.id,
        "filename": document.filename,
        "file_path": document.file_path,
        "file_size": document.file_size,
        "file_type": document.file_type,
        "upload_date": document.upload_date
    }



@router.get("/{document_id}")
def get_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"message": "Document not found"}

    return document

@router.get("/")
def get_documents(db: Session = Depends(get_db)):
    documents = db.query(Document).all()
    return documents

    
@router.delete("/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"message": "Document not found"}

    try:
        if document.file_path and os.path.exists(document.file_path):
            os.remove(document.file_path)

        db.delete(document)
        db.commit()

        return {
            "message": "Document deleted successfully"
        }

    except Exception as e:
        return {
            "error": str(e)
        }



@router.put("/{document_id}")
def rename_document(
    document_id: int,
    data: RenameDocument,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"message": "Document not found"}

    old_path = document.file_path

    folder = os.path.dirname(old_path)

    new_path = os.path.join(
        folder,
        data.filename
    )

    if os.path.exists(old_path):
        os.rename(old_path, new_path)

    document.filename = data.filename
    document.file_path = new_path

    db.commit()

    return {
        "message": "Document renamed successfully",
        "new_name": document.filename
    }
@router.get("/search/")
def search_documents(
    filename: str,
    db: Session = Depends(get_db)
):
    documents = db.query(Document).filter(
        Document.filename.contains(filename)
    ).all()

    return documents

@router.get("/view/{document_id}")
def view_document(document_id: int, db: Session = Depends(get_db)):

    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"error": "Document not found"}

    return FileResponse(
        path=document.file_path,
        media_type="application/pdf"
    )

@router.get("/download/{document_id}")
def download_document(
    document_id: int,
    db: Session = Depends(get_db)
):

    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"error": "Document not found"}

    return FileResponse(
        path=document.file_path,
        filename=document.filename,
        media_type="application/octet-stream"
    )

@router.post("/forward/{document_id}")
def forward_document(
    document_id: int,
    db: Session = Depends(get_db)
):
    document = db.query(Document).filter(
        Document.id == document_id
    ).first()

    if not document:
        return {"message": "Document not found"}

    return {
        "message": "Document ready for AI processing",
        "document_id": document.id,
        "filename": document.filename,
        "file_path": document.file_path
    }