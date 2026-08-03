from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import shutil

from services.history_service import add_document_history
from services.document_service import save_document
from services.pdf_services import extract_text_from_pdf
from services.chunk_service import chunk_text
from services.embedding_service import create_embeddings
from services.faiss_service import (
    create_faiss_index,
    save_faiss_index
)


router = APIRouter()


UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)



@router.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...)
):

    try:

        # -----------------------------
        # Validate PDF
        # -----------------------------

        if not file.filename.lower().endswith(".pdf"):

            raise HTTPException(
                status_code=400,
                detail="Only PDF files are allowed."
            )


        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )


        # -----------------------------
        # Save PDF
        # -----------------------------

        with open(
            file_path,
            "wb"
        ) as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )


        size = os.path.getsize(
            file_path
        )


        print(
            f"Saved file size: {size} bytes"
        )


        if size == 0:

            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )


        # -----------------------------
        # Extract PDF Text
        # -----------------------------

        full_text, total_pages = extract_text_from_pdf(
            file_path
        )


        if not full_text.strip():

            raise HTTPException(
                status_code=400,
                detail="No text found in PDF."
            )



        # -----------------------------
        # Chunk Text
        # -----------------------------

        chunks = chunk_text(
            full_text
        )



        # -----------------------------
        # Create Embeddings
        # -----------------------------

        embeddings = create_embeddings(
            chunks
        )



        # -----------------------------
        # FAISS Index
        # -----------------------------

        index = create_faiss_index(
            embeddings
        )


        save_faiss_index(
            index,
            chunks
        )



        # -----------------------------
        # File Metadata
        # -----------------------------

        size_mb = round(
            size / (1024 * 1024),
            2
        )



        save_document({

            "filename": file.filename,

            "pages": total_pages,

            "size": f"{size_mb} MB",

            "chunks": len(chunks),

            "status": "Ready"

        })



        # -----------------------------
        # Save History
        # -----------------------------

        add_document_history(
            file.filename
        )



        return {

            "filename": file.filename,

            "pages": total_pages,

            "size": f"{size_mb} MB",

            "characters": len(full_text),

            "total_chunks": len(chunks),

            "first_chunk": chunks[0] if chunks else "",

            "status": "Uploaded Successfully"

        }



    except HTTPException:

        raise



    except Exception as e:

        print(
            "UPLOAD ERROR:",
            e
        )

        raise HTTPException(

            status_code=500,

            detail=str(e)

        )