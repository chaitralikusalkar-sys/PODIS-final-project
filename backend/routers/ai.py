from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
import shutil
import os

from services.ocr_service import OCRService

from services.embedding_service import (
    create_embeddings,
    generate_question_embedding
)

from services.search_service import (
    create_faiss_index,
    search_similar
)

from services.rag_service import rag_pipeline

from services.summary_service import generate_summary

from services.keyword_service import extract_keywords

from services.history_service import (
    save_chat,
    load_history
)


router = APIRouter(
    prefix="/ai",
    tags=["AI Processing"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


# ===================================================
# Process Document
# ===================================================

@router.post("/process")
async def process_document(
    file: UploadFile = File(...)
):

    try:

        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        with open(file_path, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        result = OCRService.process(
            file_path
        )

        chunks = result.get(
            "chunks",
            []
        )

        if len(chunks) == 0:

            raise HTTPException(
                status_code=400,
                detail="No text extracted."
            )

        embeddings = create_embeddings(
            chunks
        )

        create_faiss_index(
            embeddings,
            chunks
        )

        return {

            "status": "success",

            "message": "Document processed successfully.",

            "filename": result["filename"],

            "ocr_engine": result["ocr_engine"],

            "characters": len(result["text"]),

            "total_chunks": len(chunks),

            "embedding_dimension": embeddings.shape[1]

        }

    except HTTPException:

        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# Search
# ===================================================

class SearchRequest(BaseModel):

    query: str


@router.post("/search")
def search_document(
    data: SearchRequest
):

    try:

        query_embedding = generate_question_embedding(
            data.query
        )

        results = search_similar(
            query_embedding,
            top_k=3
        )

        return {

            "status": "success",

            "query": data.query,

            "total_results": len(results),

            "results": results

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# Chat (RAG)
# ===================================================

class ChatRequest(BaseModel):

    question: str


@router.post("/chat")
def chat_document(
    data: ChatRequest
):

    try:

        response = rag_pipeline(
            data.question
        )

        save_chat(

            data.question,

            response["answer"]

        )

        return {

            "status": "success",

            "question": response["question"],

            "answer": response["answer"],

            "confidence": response["confidence"],

            "sources": response["sources"]

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# Summary
# ===================================================

class SummaryRequest(BaseModel):

    text: str


@router.post("/summary")
def summary_document(
    data: SummaryRequest
):

    try:

        summary = generate_summary(
            data.text
        )

        return {

            "status": "success",

            "summary": summary

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# Keywords
# ===================================================

class KeywordRequest(BaseModel):

    text: str


@router.post("/keywords")
def keyword_document(
    data: KeywordRequest
):

    try:

        keywords = extract_keywords(
            data.text
        )

        return {

            "status": "success",

            "total_keywords": len(keywords),

            "keywords": keywords

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# Chat History
# ===================================================

@router.get("/history")
def history():

    try:

        return {

            "status": "success",

            "total_chats": len(load_history()),

            "history": load_history()

        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ===================================================
# AI Status
# ===================================================

@router.get("/status")
def status():

    return {

        "service": "AI Processing",

        "status": "running",

        "version": "Day 11",

        "modules": [

            "OCR Engine",

            "Image Preprocessing",

            "Text Extraction",

            "Chunking",

            "Embeddings",

            "FAISS",

            "Semantic Search",

            "RAG Pipeline",

            "Summary",

            "Keyword Extraction",

            "Chat History",

            "Confidence Score",

            "Strict Citation",

            "Qwen (Ollama)"

        ]

    }