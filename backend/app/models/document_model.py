from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.database.connection import Base

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    filename = Column(String, nullable=False)

    file_path = Column(String(255))

    file_size = Column(Integer)

    file_type = Column(String)

    processing_status = Column(
        String,
        default="Uploaded"
    )

    upload_date = Column(
        DateTime,
        default=datetime.utcnow
    )