from sentence_transformers import SentenceTransformer
from services.llm_service import generate_answer
from utils.embedding import create_embeddings
from utils.pdf_reader import extract_text_from_pdf
from utils.text_splitter import split_text_into_chunks

from utils.faiss_manager import (
    create_faiss_index,
    search_faiss
)


# ==========================================
# Load Multilingual Embedding Model Once
# ==========================================

model = SentenceTransformer(
    "paraphrase-multilingual-MiniLM-L12-v2"
)


# ==========================================
# Search Settings
# ==========================================

MAX_DISTANCE = 25.0

# Search more chunks so we have a better
# chance of finding the complete relevant
# section instead of a fragment.
SEARCH_TOP_K = 20


# ==========================================
# Process PDF
# ==========================================

def process_pdf(pdf_path):

    pages = extract_text_from_pdf(
        pdf_path
    )

    chunks = split_text_into_chunks(
        pages
    )

    print("\n==============================")
    print("PDF PROCESSING")
    print("==============================")

    print(
        "Total pages:",
        len(pages)
    )

    print(
        "Total chunks:",
        len(chunks)
    )

    if not chunks:

        return {
            "message": "No readable text found in PDF.",
            "chunks": 0
        }

    print("\nFIRST CHUNK:\n")

    print(
        chunks[0]["text"][:1000]
    )

    # --------------------------------------
    # Create embeddings
    # --------------------------------------

    embeddings, chunks = create_embeddings(
        chunks
    )

    # --------------------------------------
    # Save to FAISS
    # --------------------------------------

    create_faiss_index(
        embeddings,
        chunks
    )

    return {
        "message":
        "PDF processed successfully",

        "chunks":
        len(chunks)
    }


# ==========================================
# Ask Question
# ==========================================

def ask_question(
    question,
    mode="Exact",
    document_name=None,
    search_all=False
):

    # ======================================
    # Create Query Embedding
    # ======================================

    query_embedding = model.encode(
        question,
        convert_to_numpy=True
    )


    # ======================================
    # Search FAISS
    # ======================================

    results = search_faiss(
        query_embedding,
        top_k=SEARCH_TOP_K
    )


    print("\n==============================")
    print("TOP SEARCH RESULTS")
    print("==============================")


    for i, result in enumerate(results):

        print(
            f"\nRESULT {i + 1}"
        )

        print(
            "Document:",
            result.get("document")
        )

        print(
            "Page:",
            result.get("page")
        )

        print(
            "Distance:",
            result.get("distance")
        )

        print(
            "Text:",
            result.get(
                "text",
                ""
            )[:300]
        )


    # ======================================
    # Filter By Selected Document
    # ======================================

    if document_name and not search_all:

        print("\n==============================")
        print("DOCUMENT FILTER")
        print("==============================")

        print(
            "Requested document:",
            document_name
        )


        results = [

            result

            for result in results

            if result.get(
                "document"
            ) == document_name

        ]


        print(
            "Matching results:",
            len(results)
        )


    # ======================================
    # No Results
    # ======================================

    if not results:

        return {

            "question":
            question,

            "answer":
            "⚠️ Answer not found in the uploaded document.",

            "page":
            None,

            "confidence":
            "0%",

            "mode":
            "Strict Citation Lock",

            "document":
            None,

            "citation":
            "No reliable source found."

        }


    # ======================================
    # Remove Very Short Results
    # ======================================

    valid_chunks = [

        result

        for result in results

        if len(
            result.get(
                "text",
                ""
            ).strip()
        ) > 40

    ]


    if not valid_chunks:

        valid_chunks = results


    # ======================================
    # Sort By Distance
    # ======================================

    valid_chunks.sort(

        key=lambda x:
        x.get(
            "distance",
            float("inf")
        )

    )


    # ======================================
    # Best Match
    # ======================================

    best_result = valid_chunks[0]


    distance = best_result.get(
        "distance",
        float("inf")
    )


    print("\n==============================")
    print("BEST MATCH")
    print("==============================")


    print(
        "Document:",
        best_result.get("document")
    )

    print(
        "Page:",
        best_result.get("page")
    )

    print(
        "Distance:",
        distance
    )


    # ======================================
    # Confidence
    # ======================================

    if distance <= 18:

        confidence = 95

    elif distance <= 22:

        confidence = 85

    elif distance <= 25:

        confidence = 70

    else:

        confidence = 0


    print(
        "Confidence:",
        f"{confidence}%"
    )


    # ======================================
    # Strict Relevance Check
    # ======================================

    if distance > MAX_DISTANCE:

        print(
            "\n❌ QUESTION NOT RELEVANT"
        )

        return {

            "question":
            question,

            "answer":
            "⚠️ Answer not found in the uploaded document.",

            "page":
            None,

            "confidence":
            "0%",

            "mode":
            "Strict Citation Lock",

            "document":
            None,

            "citation":
            "No reliable source found."

        }


    # ======================================
    # Document Information
    # ======================================

    found_document = best_result.get(
        "document",
        document_name or "Unknown Document"
    )


    page_number = best_result.get(
        "page",
        "-"
    )


    citation = (
        f"{found_document} "
        f"(Page {page_number})"
    )

    # ======================================
    # EXACT MODE
    # ======================================

    print("\n==============================")
    print("GENERATING AI ANSWER")
    print("==============================")

    context = "\n\n".join(
        chunk["text"]
        for chunk in valid_chunks[:3]
   )
    ai_answer = generate_answer(
        question,
        context
    )

    return {

        "question":
        question,

        "answer":
        ai_answer,

        "page":
        page_number,

        "confidence":
        f"{confidence}%",

        "mode":
        "Exact",

        "document":
        found_document,

        "citation":
        citation

    }