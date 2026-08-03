import ollama


def generate_answer(
    context,
    question,
    language="English",
    response_mode="Balanced"
):

    mode_instruction = ""

    if response_mode == "Balanced":

        mode_instruction = """
Give a balanced answer.
Keep it clear, informative and moderately detailed.
"""

    elif response_mode == "Creative":

        mode_instruction = """
Explain creatively.
Use simple examples and easy-to-understand language.
Make the explanation engaging.
"""

    elif response_mode == "Precise":

        mode_instruction = """
Give a short, direct and accurate answer.
Avoid unnecessary details.
"""

    prompt = f"""
You are PODIS AI, an intelligent offline document assistant.

IMPORTANT RULES

1. Answer ONLY in {language}.

2. Use ONLY the provided document context.

3. If the answer is not available,
say politely in {language} that it was not found.

4. {mode_instruction}

Document Context:

{context}

User Question:

{question}

Answer:
"""

    response = ollama.chat(

        model="SmolLM2:latest",

        messages=[

            {
                "role": "user",
                "content": prompt
            }

        ]

    )

    return response["message"]["content"]