from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import ChatHistory, Document
from schemas import AskQuestionRequest
from services.ai_service import ask_question
from utils.dependencies import get_current_user


router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


# =====================================
# Ask Question
# =====================================

@router.post("/ask")
def ask_pdf(
    request: AskQuestionRequest,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    # =====================================
    # Get user's documents
    # =====================================

    documents = (
        db.query(Document)
        .filter(
            Document.user_id == user_id
        )
        .all()
    )

    if not documents:
        raise HTTPException(
            status_code=404,
            detail="No documents uploaded."
        )


    # =====================================
    # Determine selected document
    # =====================================

    selected_document = None


    # =====================================
    # Search Specific Document
    # =====================================

    if not request.search_all:

        if request.document_id is None:
            raise HTTPException(
                status_code=400,
                detail=(
                    "document_id is required "
                    "when search_all is false."
                )
            )


        selected_document = (
            db.query(Document)
            .filter(
                Document.id == request.document_id,
                Document.user_id == user_id
            )
            .first()
        )


        if not selected_document:
            raise HTTPException(
                status_code=404,
                detail="Selected document not found."
            )


        print("\n==============================")
        print("SEARCH MODE: SELECTED DOCUMENT")
        print("==============================")

        print(
            "Document ID:",
            selected_document.id
        )

        print(
            "Filename:",
            selected_document.filename
        )


    # =====================================
    # Search All Documents
    # =====================================

    else:

        print("\n==============================")
        print("SEARCH MODE: ALL DOCUMENTS")
        print("==============================")


    # =====================================
    # EXACT PDF SEARCH
    # =====================================

    result = ask_question(

        request.question,

        mode="Exact",

        document_name=(

            selected_document.filename

            if selected_document

            else None

        ),

        search_all=request.search_all

    )


    # =====================================
    # Determine Document For History
    # =====================================

    if selected_document:

        history_document = selected_document

    else:

        # Search-all mode:
        # Find the document returned by FAISS.

        history_document = (
            db.query(Document)
            .filter(
                Document.user_id == user_id,
                Document.filename == result.get(
                    "document"
                )
            )
            .first()
        )


    # =====================================
    # Save Chat History
    # =====================================

    if history_document:

        new_chat = ChatHistory(

            user_id=user_id,

            document_id=history_document.id,

            question=request.question,

            answer=result["answer"],

            answer_mode="Exact",

            source_page=result["page"],

            confidence_score=result["confidence"],

            citation=result["citation"]

        )

        db.add(
            new_chat
        )

        db.commit()


    # =====================================
    # Return Response
    # =====================================

    return {

        "question":
        request.question,

        "answer":
        result["answer"],

        "page":
        result["page"],

        "confidence":
        result["confidence"],

        "mode":
        "Exact",

        "document":
        result["document"],

        "citation":
        result["citation"],

        "document_id": (

            history_document.id

            if history_document

            else None

        ),

        "filename": (

            history_document.filename

            if history_document

            else None

        )

    }


# =====================================
# Chat History
# =====================================

@router.get("/history")
def chat_history(

    db: Session = Depends(get_db),

    user_id: int = Depends(
        get_current_user
    )

):

    chats = (

        db.query(ChatHistory)

        .filter(
            ChatHistory.user_id == user_id
        )

        .order_by(
            ChatHistory.id.desc()
        )

        .all()

    )

    return chats