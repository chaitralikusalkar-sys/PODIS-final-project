import requests

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

MODEL_NAME = "qwen2.5:1.5b"


def generate_answer(
    context,
    question,
    language="English",
    response_mode="Balanced"
):
    """
    Generate an answer using ONLY the retrieved PDF context.
    Supports language selection and response modes.
    """

    # =====================================
    # Response Mode Instructions
    # =====================================

    mode_instruction = ""

    if response_mode == "Balanced":
        mode_instruction = """
Give a balanced answer.
Keep it clear, informative, and moderately detailed.
"""

    elif response_mode == "Creative":
        mode_instruction = """
Explain creatively.
Use simple examples ONLY if they are supported by the document.
Make the explanation engaging without adding outside knowledge.
"""

    elif response_mode == "Precise":
        mode_instruction = """
Give a short, direct and accurate answer.
Avoid unnecessary details.
"""

    # =====================================
    # Prompt
    # =====================================

    prompt = f"""
You are PODIS AI, a STRICT offline document question-answering assistant.

Your ONLY source of knowledge is the document context provided below.

==================================================
STRICT RULES (FOLLOW WITHOUT EXCEPTION)
==================================================

1. Answer ONLY in {language}.
2. Use ONLY the provided document context.
3. NEVER use your own knowledge.
4. NEVER guess.
5. NEVER infer missing information.
6. NEVER invent facts.
7. NEVER mention information not present in the document.
8. If the answer cannot be found, reply exactly:

Answer not found in the uploaded document.

9. Every sentence must be supported by the document.
10. If a sentence is unsupported, remove it.
11. Do not combine the document with your own knowledge.
12. It is better to give a shorter answer than an incorrect one.
13. Rewrite the information in your own words whenever possible.
14. Do not copy long passages from the document.
15.

{mode_instruction}

==================================================
DOCUMENT CONTEXT
==================================================

{context}

==================================================
QUESTION
==================================================

{question}

==================================================
ANSWER
==================================================
"""

    try:

        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0,
                    "top_p": 0.3,
                    "repeat_penalty": 1.2,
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