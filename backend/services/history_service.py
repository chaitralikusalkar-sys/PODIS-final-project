import os
import json
from datetime import datetime


# ==========================================================
# History Storage
# ==========================================================

HISTORY_FOLDER = "history"
HISTORY_FILE = os.path.join(
    HISTORY_FOLDER,
    "chat_history.json"
)

os.makedirs(
    HISTORY_FOLDER,
    exist_ok=True
)


# ==========================================================
# Internal Helpers
# ==========================================================

def ensure_database():
    """
    Creates the history folder and JSON file if they do not exist.
    """

    os.makedirs(HISTORY_FOLDER, exist_ok=True)

    if not os.path.exists(HISTORY_FILE):
        with open(
            HISTORY_FILE,
            "w",
            encoding="utf-8"
        ) as file:
            json.dump(
                [],
                file,
                indent=4,
                ensure_ascii=False
            )


def load_history():
    """
    Load complete history.
    """

    ensure_database()

    with open(
        HISTORY_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        try:
            return json.load(file)
        except Exception:
            return []


def save_history(history):
    """
    Save complete history list.
    """

    ensure_database()

    with open(
        HISTORY_FILE,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            history,
            file,
            indent=4,
            ensure_ascii=False
        )


# ==========================================================
# Public APIs (Existing)
# ==========================================================

def get_history():
    return load_history()


def add_document_history(filename):

    history = load_history()

    history.append({
        "id": len(history) + 1,
        "type": "document",
        "document": filename,
        "question": "",
        "answer": "",
        "date": datetime.now().strftime("%d %b %Y"),
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

    save_history(history)


def add_chat_history(question, answer):

    history = load_history()

    history.append({
        "id": len(history) + 1,
        "type": "chat",
        "document": "",
        "question": question,
        "answer": answer,
        "date": datetime.now().strftime("%d %b %Y"),
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

    save_history(history)


def delete_history(item_id):

    history = load_history()

    old_length = len(history)

    history = [
        item
        for item in history
        if item.get("id") != item_id
    ]

    save_history(history)

    return len(history) < old_length


# ==========================================================
# Backward Compatibility
# ==========================================================

def save_chat(question, answer):
    """
    Alias used by the newer branch.
    """

    add_chat_history(question, answer)

    return True


def clear_history():
    """
    Clears all history.
    """

    save_history([])

    return True