import requests


OLLAMA_URL = "http://localhost:11434/api/generate"

MODEL_NAME = "qwen2.5-coder:7b"



def generate_answer(question, context):


    prompt = f"""

You are an AI document assistant.

Answer only from the context.

Context:

{context}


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

                "stream": False

            },

            timeout=120

        )


        response.raise_for_status()


        data = response.json()


        return data.get(
            "response",
            "No answer generated."
        )


    except Exception as e:

        return f"Ollama Error: {str(e)}"