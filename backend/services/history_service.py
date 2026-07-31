import os
import json
from datetime import datetime


HISTORY_FOLDER = "history"

HISTORY_FILE = os.path.join(
    HISTORY_FOLDER,
    "chat_history.json"
)


os.makedirs(
    HISTORY_FOLDER,
    exist_ok=True
)


def save_chat(question, answer):

    history = []

    if os.path.exists(HISTORY_FILE):

        with open(
            HISTORY_FILE,
            "r",
            encoding="utf-8"
        ) as file:

            try:

                history = json.load(file)

            except:

                history = []


    history.append({

        "time": datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        ),

        "question": question,

        "answer": answer

    })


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


    return True



def load_history():

    if not os.path.exists(HISTORY_FILE):

        return []


    with open(

        HISTORY_FILE,

        "r",

        encoding="utf-8"

    ) as file:

        return json.load(file)



def clear_history():

    with open(

        HISTORY_FILE,

        "w",

        encoding="utf-8"

    ) as file:

        json.dump(

            [],

            file,

            indent=4

        )

    return True