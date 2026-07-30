from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
    TIMESTAMP,
    Enum,
    Boolean
)
from sqlalchemy.sql import func
from database import Base


# =====================================
# User Table
# =====================================

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )


# =====================================
# Documents Table
# (Member 2)
# =====================================

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    filename = Column(
        String(255),
        nullable=False
    )

    file_path = Column(
        String(500),
        nullable=False
    )

    file_type = Column(String(50))

    total_pages = Column(Integer)

    status = Column(
        String(50),
        default="Indexed"
    )

    upload_date = Column(
        TIMESTAMP,
        server_default=func.now()
    )


# =====================================
# Chat History Table
# (Member 3)
# =====================================

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    document_id = Column(
        Integer,
        ForeignKey("documents.id")
    )

    question = Column(
        Text,
        nullable=False
    )

    answer = Column(
        Text,
        nullable=False
    )

    answer_mode = Column(
        Enum(
            "Exact",
            "AI Explanation",
            name="answer_mode_enum"
        ),
        nullable=False
    )

    source_page = Column(Integer)

    confidence_score = Column(
        String(20)
    )

    citation = Column(
        Text
    )

    created_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )


# =====================================
# User Settings Table
# (Member 3)
# =====================================

class Settings(Base):
    __tablename__ = "settings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    theme = Column(
        Enum(
            "Light",
            "Dark",
            name="theme_enum"
        ),
        default="Dark"
    )

    answer_mode = Column(
        Enum(
            "Exact",
            "AI Explanation",
            name="default_answer_mode_enum"
        ),
        default="AI Explanation"
    )

    offline_mode = Column(
        Boolean,
        default=True
    )