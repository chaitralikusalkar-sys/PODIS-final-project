import time

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.embedding_service import create_embeddings
from services.faiss_service import load_faiss_index
from services.llm_service import generate_answer
from services.history_service import add_chat_history


router = APIRouter()


class QuestionRequest(BaseModel):
    question: str
    language: str = "English"
    response_mode: str = "Balanced"



@router.post("/ask")
def ask_question(data: QuestionRequest):

    try:

        start = time.time()

        question = data.question
        language = data.language
        response_mode = data.response_mode


        print("Question:", question)
        print("Language:", language)
        print("Response Mode:", response_mode)


        # Load FAISS index
        index, chunks = load_faiss_index()


        # Create question embedding
        question_embedding = create_embeddings(
            [question]
        ).astype("float32")


        # Search similar chunks
        distance, position = index.search(
            question_embedding,
            3
        )


        retrieved_chunks = []

        for idx in position[0]:

            if idx != -1:
                retrieved_chunks.append(
                    chunks[idx]
                )


        context = "\n\n".join(
            retrieved_chunks
        )


        # Generate AI answer
        answer = generate_answer(
            context=context,
            question=question,
            language=language,
            response_mode=response_mode
        )


        # Save chat history
        add_chat_history(
            question,
            answer
        )


        response_time = round(
            time.time() - start,
            2
        )


        return {

            "question": question,

            "language": language,

            "response_mode": response_mode,

            "answer": answer,

            "sources": retrieved_chunks,

            "distance": float(
                distance[0][0]
            ),

            "response_time": response_time

        }


    except Exception as e:

        print(e)

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )