import requests


OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

# Model installed in Ollama and used by PODIS
MODEL_NAME = "qwen2.5:1.5b"


def generate_answer(question, context):
    """
    Generates an answer using ONLY the retrieved document context.
    """

    prompt = f"""
You are the offline AI answer module of PODIS.

Your task is to answer the user's question using ONLY the
information provided in the uploaded PDF context.

IMPORTANT RULES:

1. Do NOT use outside knowledge.
2. Do NOT copy sentences directly from the PDF.
3. Explain the answer in your own words.
4. Do NOT invent facts, examples, names, or dates.
5. Keep the meaning faithful to the document.
6. If the answer cannot be found in the context, reply EXACTLY:

Answer not found in the uploaded document.

7. Answer in the SAME LANGUAGE as the user's question.
8. Keep the answer clear and concise.

PDF CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
"""

    try:

        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.3,
                    "top_p": 0.8,
                },
            },
            timeout=120,
        )

        response.raise_for_status()

        data = response.json()

        answer = data.get("response", "").strip()

        if not answer:
            return "Unable to generate answer."

        return answer

    except requests.exceptions.RequestException as e:

        return (
            "Unable to connect to the offline AI model. "
            f"({e})"
        )