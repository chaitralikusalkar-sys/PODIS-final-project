import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "qwen2.5-coder:7b"


def generate_answer(question, context):

    prompt = f"""
You are PODIS AI Assistant.

If the user greets you (hello, hi, hey, good morning),
reply politely.

Example:
User: hello
Assistant: Hello! How can I help you today?

For all document questions:

Answer ONLY using the context below.

If the answer is not available in the context, reply:

"I don't know based on the provided document."

Context:
--------------------
{context}
--------------------

Question:
{question}

Answer:
"""

    try:

        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False,
                "temperature": 0.2
            },
            timeout=120
        )

        response.raise_for_status()

        data = response.json()

        return data.get("response", "No response generated.")

    except Exception as e:

        return str(e)