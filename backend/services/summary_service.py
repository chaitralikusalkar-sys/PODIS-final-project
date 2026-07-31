
import os
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "qwen2.5:1.5b"

SUMMARY_FOLDER = "summaries"

os.makedirs(
    SUMMARY_FOLDER,
    exist_ok=True
)


def generate_summary(text):

    prompt = f"""
You are the document summarization module of a Private Offline Document Intelligence System.

Your task is to summarize ONLY the information present in the provided document.

IMPORTANT RULES:
1. Do not add information that is not present in the document.
2. Do not invent facts or examples.
3. Do not give a very short summary.
4. Cover the major ideas, important facts, concepts, and conclusions from the document.
5. Write EXACTLY 5 detailed bullet points.
6. Each bullet point should contain 2 to 4 complete sentences.
7. Each bullet should explain an important part of the document clearly.
8. Use simple and understandable language.
9. Keep important technical terms, names, numbers, and facts from the document.
10. Do not say "the document says" repeatedly.
11. Do not include a separate introduction or conclusion.
12. Return ONLY the 5 bullet points.

DOCUMENT:
{text}

DETAILED SUMMARY:
"""

    response = requests.post(

        OLLAMA_URL,

        json={
            "model": MODEL_NAME,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.2,
                "num_predict": 700
            }
        },

        timeout=120
    )

    response.raise_for_status()

    summary = response.json()["response"].strip()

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
