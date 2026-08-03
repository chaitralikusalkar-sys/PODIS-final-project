import json
import os

DOCUMENT_FILE = "storage/documents.json"


def initialize_documents():

    os.makedirs("storage", exist_ok=True)

    if not os.path.exists(DOCUMENT_FILE):
        with open(DOCUMENT_FILE, "w") as f:
            json.dump([], f)


def load_documents():

    initialize_documents()

    with open(DOCUMENT_FILE, "r") as f:
        return json.load(f)


def save_document(document):

    documents = load_documents()

    documents.append(document)

    with open(DOCUMENT_FILE, "w") as f:
        json.dump(documents, f, indent=4)


def delete_document(filename):

    documents = load_documents()

    documents = [
        doc for doc in documents
        if doc["filename"] != filename
    ]

    with open(DOCUMENT_FILE, "w") as f:
        json.dump(documents, f, indent=4)