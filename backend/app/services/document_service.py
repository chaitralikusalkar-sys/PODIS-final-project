from app.models.document_model import Document

def get_all_documents(db):
    return db.query(Document).all()