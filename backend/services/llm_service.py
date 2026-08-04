import requests

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

MODEL_NAME = "qwen2.5:1.5b"


def generate_answer(question, context):
    """
    Generate an answer using ONLY the retrieved PDF context.
    """

    prompt = f"""
You are PODIS AI, a STRICT document question-answering assistant.

Your ONLY source of knowledge is the PDF context provided below.

==================================================
STRICT RULES (FOLLOW WITHOUT EXCEPTION)
==================================================

1. Answer ONLY from the PDF context.
2. NEVER use your own knowledge.
3. NEVER guess.
4. NEVER infer missing information.
5. NEVER add examples.
6. NEVER add definitions.
7. NEVER add explanations that are not explicitly written.
8. NEVER mention facts that do not appear in the PDF context.
9. If the answer is incomplete in the PDF, answer only with the available information.
10. If the answer cannot be found in the context, reply EXACTLY:

Answer not found in the uploaded document.

11. Every sentence in your answer must be directly supported by the PDF context.
12. Before writing the final answer, check every sentence:
    - If a sentence cannot be supported by the context,
      REMOVE that sentence.
13. Do not combine the PDF with your own knowledge.
14. It is better to give a shorter answer than an incorrect one.
15. Answer in the SAME LANGUAGE as the user's question.
16. Rewrite the information in your own words. Do NOT copy long sentences directly from the PDF. Short phrases may be reused only when necessary to preserve accuracy.
==================================================
WRITING STYLE
==================================================

- Use simple language.
- Use short paragraphs.
- Leave one blank line between paragraphs.
- Use bullet points only if the PDF naturally contains multiple points.
- Do NOT use Markdown symbols such as **, ##, or ```.

==================================================
PDF CONTEXT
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