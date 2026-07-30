from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from database import get_db
from models import Document, ChatHistory
from utils.dependencies import get_current_user

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user)
):

    # Total uploaded documents
    total_documents = (
        db.query(Document)
        .filter(Document.user_id == user_id)
        .count()
    )

    # Total searches
    total_searches = (
        db.query(ChatHistory)
        .filter(ChatHistory.user_id == user_id)
        .count()
    )

    # Last searched document
    last_chat = (
        db.query(ChatHistory)
        .filter(ChatHistory.user_id == user_id)
        .order_by(ChatHistory.id.desc())
        .first()
    )

    last_question = (
        last_chat.question
        if last_chat
        else "No searches yet"
    )

    last_document = "None"

    if last_chat:

        document = (
            db.query(Document)
            .filter(Document.id == last_chat.document_id)
            .first()
        )

        if document:
            last_document = document.filename

    return {

        "documents": total_documents,

        "searches": total_searches,

        "last_question": last_question,

        "last_document": last_document

    }