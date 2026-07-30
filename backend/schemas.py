from pydantic import BaseModel
from typing import Optional


# =====================================
# Authentication Schemas
# =====================================

class UserRegister(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


# =====================================
# Document Schema
# =====================================

class DocumentResponse(BaseModel):
    id: int
    filename: str
    status: str

    class Config:
        from_attributes = True


# =====================================
# Chat Request
# =====================================

class AskQuestionRequest(BaseModel):
    question: str

    # Search across all user's documents
    search_all: bool = False

    # Selected document ID
    document_id: Optional[int] = None

# =====================================
# Chat Response
# =====================================

class ChatResponse(BaseModel):
    question: str
    answer: str
    page: Optional[int]
    confidence: str
    mode: str
    document: Optional[str]
    citation: str
    highlight: Optional[str] = None
    # =====================================
# Settings Schema
# =====================================

class SettingsUpdate(BaseModel):
    theme: str
    answer_mode: str
    offline_mode: bool