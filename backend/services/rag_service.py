from services.embedding_service import generate_question_embedding
from services.search_service import search_similar
from services.chat_service import generate_answer


GREETINGS = [
    "hi",
    "hello",
    "hey",
    "good morning",
    "good afternoon",
    "good evening",
    "hii"
]


def rag_pipeline(question):

    question = question.strip()

    # ======================================
    # Greeting Detection
    # ======================================

    if question.lower() in GREETINGS:

        return {

            "status": "success",

            "question": question,

            "answer": "Hello! 👋 How can I help you with your document today?",

            "confidence": 100,

            "sources": []

        }

    # ======================================
    # Generate Question Embedding
    # ======================================

    query_embedding = generate_question_embedding(
        question
    )

    # ======================================
    # Retrieve Similar Chunks
    # ======================================

    results = search_similar(
        query_embedding,
        top_k=3
    )

    if len(results) == 0:

        return {

            "status": "success",

            "question": question,

            "answer": "No relevant document found.",

            "confidence": 0,

            "sources": []

        }

    # ======================================
    # Build Context
    # ======================================

    context = ""

    for item in results:

        context += item["text"] + "\n\n"

    # ======================================
    # Generate AI Answer
    # ======================================

    answer = generate_answer(
        question,
        context
    )

    # ======================================
    # Highest Confidence
    # ======================================

    confidence = max(

        item["confidence"]

        for item in results

    )

    # ======================================
    # Return Response
    # ======================================

    return {

        "status": "success",

        "question": question,

        "answer": answer,

        "confidence": confidence,

        "sources": [

            {

                "document": item["document"],

                "page": item["page"],

                "chunk_id": item["chunk_id"],

                "confidence": item["confidence"],

                "citation": item["citation"],

                "source": item["source"]

            }

            for item in results

        ]

    }