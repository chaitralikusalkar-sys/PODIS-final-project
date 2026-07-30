import json
import os

SUMMARY_FOLDER = "processed/summaries"

os.makedirs(

    SUMMARY_FOLDER,

    exist_ok=True

)


def save_document_summary(

    filename,

    summary,

    keywords

):

    output = {

        "filename": filename,

        "summary": summary,

        "keywords": keywords

    }

    path = os.path.join(

        SUMMARY_FOLDER,

        filename + ".json"

    )

    with open(

        path,

        "w",

        encoding="utf-8"

    ) as f:

        json.dump(

            output,

            f,

            indent=4,

            ensure_ascii=False

        )

    return path