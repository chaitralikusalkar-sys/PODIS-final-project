import os
import pickle
import faiss
import numpy as np

from services.confidence_service import calculate_confidence


INDEX_PATH = "faiss_index/index.faiss"
DATA_PATH = "faiss_index/chunks.pkl"

os.makedirs("faiss_index", exist_ok=True)


# ==========================================
# Create FAISS Index
# ==========================================

def create_faiss_index(embeddings, chunks):

    embeddings = np.array(
        embeddings,
        dtype=np.float32
    )

    if embeddings.ndim != 2:
        raise Exception(
            "Embeddings should be 2D"
        )

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(
        dimension
    )

    index.add(embeddings)

    faiss.write_index(
        index,
        INDEX_PATH
    )

    with open(
        DATA_PATH,
        "wb"
    ) as file:

        pickle.dump(
            chunks,
            file
        )

    return True


# ==========================================
# Load FAISS Index
# ==========================================

def load_faiss_index():

    if not os.path.exists(INDEX_PATH):
        raise Exception("FAISS index not found.")

    return faiss.read_index(INDEX_PATH)


# ==========================================
# Search Similar Chunks
# ==========================================

def search_similar(
    query_embedding,
    top_k=3
):

    if not os.path.exists(INDEX_PATH):
        return []

    index = load_faiss_index()

    query_embedding = np.array(
        query_embedding,
        dtype=np.float32
    )

    if query_embedding.ndim == 1:

        query_embedding = np.expand_dims(
            query_embedding,
            axis=0
        )

    distances, indices = index.search(
        query_embedding,
        top_k
    )

    with open(
        DATA_PATH,
        "rb"
    ) as file:

        chunks = pickle.load(file)

    results = []

    for distance, idx in zip(
        distances[0],
        indices[0]
    ):

        if idx == -1:
            continue

        chunk = chunks[idx]

        confidence = calculate_confidence(
            float(distance)
        )

        result = {

            "document": chunk.get(
                "document",
                "Unknown"
            ),

            "page": chunk.get(
                "page",
                1
            ),

            "chunk_id": chunk.get(
                "chunk_id",
                idx + 1
            ),

            "text": chunk.get(
                "text",
                ""
            ),

            "distance": round(
                float(distance),
                4
            ),

            "confidence": confidence,

            "citation": {
                "document": chunk.get(
                    "document",
                    "Unknown"
                ),
                "page": chunk.get(
                    "page",
                    1
                ),
                "chunk_id": chunk.get(
                    "chunk_id",
                    idx + 1
                )
            },

            "source": f'{chunk.get("document","Unknown")} | Page {chunk.get("page",1)} | Chunk {chunk.get("chunk_id",idx+1)}'

        }

        results.append(result)

    return results


# ==========================================
# Delete FAISS Index
# ==========================================

def delete_index():

    if os.path.exists(INDEX_PATH):
        os.remove(INDEX_PATH)

    if os.path.exists(DATA_PATH):
        os.remove(DATA_PATH)

    return True