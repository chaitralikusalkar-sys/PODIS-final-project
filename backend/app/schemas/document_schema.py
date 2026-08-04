from pydantic import BaseModel
from datetime import datetime

class DocumentResponse(BaseModel):
    id: int
    filename: str
    file_size: int
    file_type: str
    processing_status: str
    upload_date: datetime

    class Config:
        from_attributes = True


class RenameDocument(BaseModel):
    filename: str