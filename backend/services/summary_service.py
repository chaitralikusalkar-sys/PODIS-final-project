import os
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "qwen2:7b"

SUMMARY_FOLDER = "summaries"

os.makedirs(
    SUMMARY_FOLDER,
    exist_ok=True
)


def generate_summary(text):

    prompt = f"""
You are an AI assistant.

Read the following document carefully.

Generate a clear summary in 5 bullet points.

Document:

{text}
"""

    response = requests.post(

        OLLAMA_URL,

        json={

            "model": MODEL_NAME,

            "prompt": prompt,

            "stream": False

        }

    )

    response.raise_for_status()

    summary = response.json()["response"]

    with open(

        os.path.join(
            SUMMARY_FOLDER,
            "summary.txt"
        ),

        "w",

        encoding="utf-8"

    ) as file:

        file.write(summary)

    return summary