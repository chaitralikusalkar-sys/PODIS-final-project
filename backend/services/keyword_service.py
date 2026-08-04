import os
import json
import yake


KEYWORD_FOLDER = "keywords"

os.makedirs(
    KEYWORD_FOLDER,
    exist_ok=True
)


def extract_keywords(
    text,
    max_keywords=10
):

    extractor = yake.KeywordExtractor(

        lan="en",

        n=2,

        top=max_keywords

    )

    keywords = extractor.extract_keywords(
        text
    )

    results = []

    for keyword, score in keywords:

        results.append({

            "keyword": keyword,

            "score": round(score, 4)

        })

    output_path = os.path.join(

        KEYWORD_FOLDER,

        "keywords.json"

    )

    with open(

        output_path,

        "w",

        encoding="utf-8"

    ) as file:

        json.dump(

            results,

            file,

            indent=4,

            ensure_ascii=False

        )

    return results