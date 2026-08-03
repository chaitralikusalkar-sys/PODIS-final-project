import json
import os
from datetime import datetime


HISTORY_FILE = "database/history.json"



def ensure_database():

    folder = os.path.dirname(HISTORY_FILE)

    if not os.path.exists(folder):
        os.makedirs(folder)


    if not os.path.exists(HISTORY_FILE):

        with open(HISTORY_FILE, "w") as file:
            json.dump([], file)



def load_history():

    ensure_database()

    with open(HISTORY_FILE, "r") as file:

        try:
            return json.load(file)

        except:
            return []



def save_history(history):

    ensure_database()

    with open(HISTORY_FILE, "w") as file:

        json.dump(
            history,
            file,
            indent=4
        )



# ==========================
# GET ALL HISTORY
# ==========================

def get_history():

    return load_history()



# ==========================
# ADD DOCUMENT HISTORY
# ==========================

def add_document_history(filename):

    history = load_history()


    new_item = {

        "id": len(history) + 1,

        "type": "document",

        "document": filename,

        "question": "",

        "answer": "",

        "date": datetime.now().strftime("%d %b %Y")

    }


    history.append(new_item)

    save_history(history)



# ==========================
# ADD CHAT HISTORY
# ==========================

def add_chat_history(question, answer):

    history = load_history()


    new_item = {

        "id": len(history) + 1,

        "type": "chat",

        "document": "",

        "question": question,

        "answer": answer,

        "date": datetime.now().strftime("%d %b %Y")

    }


    history.append(new_item)

    save_history(history)



# ==========================
# DELETE HISTORY
# ==========================

def delete_history(item_id):

    history = load_history()


    old_length = len(history)


    history = [

        item for item in history

        if item["id"] != item_id

    ]


    save_history(history)


    return len(history) < old_length