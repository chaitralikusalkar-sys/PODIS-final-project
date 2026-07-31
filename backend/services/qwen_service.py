import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "qwen2.5-coder:7b"


def generate_qwen_answer(
    question: str,
    context: str
):
    """
    Generate an AI answer using the local Qwen model
    running in Ollama.
    """

    prompt = f"""
You are an AI assistant for document question answering.

Answer ONLY using the provided document context.

If the answer is not found in the context,
reply with:

"I could not find the answer in the uploaded document."

-------------------------
DOCUMENT CONTEXT
-------------------------

{context}

-------------------------
QUESTION
-------------------------

{question}

-------------------------
ANSWER
-------------------------
"""

    try:

        response = requests.post(

            OLLAMA_URL,

            json={

                "model": MODEL_NAME,

                "prompt": prompt,

                "stream": False

            },

            timeout=120

        )

        response.raise_for_status()

        result = response.json()

        return result.get(
            "response",
            "No response generated."
        ).strip()

    except requests.exceptions.ConnectionError:

        return (
            "Unable to connect to Ollama. "
            "Make sure Ollama is running."
        )

    except requests.exceptions.Timeout:

        return (
            "The AI model took too long to respond."
        )

    except Exception as e:

        return f"Error: {str(e)}"