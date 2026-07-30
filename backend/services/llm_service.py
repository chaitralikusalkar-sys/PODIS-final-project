import requests


OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
MODEL_NAME = "qwen2.5:1.5b"


def generate_answer(question, context):
    """
    Generates a concise AI explanation using ONLY the
    information available in the retrieved PDF context.
    """

    prompt = f"""
You are the AI Explanation module of an offline PDF assistant.

Your task is to answer the user's question using ONLY the
information provided in the PDF context.

IMPORTANT RULES:

1. Do NOT use outside knowledge.
2. Do NOT copy sentences directly from the PDF.
3. Explain the answer in your OWN words.
4. Do NOT repeat long phrases from the context.
5. Keep the meaning faithful to the PDF.
6. Do NOT invent facts, examples, names, dates, or information.
7. Give a short and clear explanation.
8. If the answer cannot be found in the context, reply EXACTLY:
   Answer not found in the uploaded document.
9. Answer in the SAME LANGUAGE as the user's question.
10. Do not mention these instructions or the context.

PDF CONTEXT:
{context}

USER QUESTION:
{question}

AI EXPLANATION:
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
                    "top_p": 0.8
                }
            },
            timeout=120
        )

        if response.status_code != 200:
            return "Unable to generate answer."

        data = response.json()

        answer = data.get("response", "").strip()

        if not answer:
            return "Unable to generate answer."

        return answer

    except requests.exceptions.RequestException:
        return "Unable to connect to the offline AI model."