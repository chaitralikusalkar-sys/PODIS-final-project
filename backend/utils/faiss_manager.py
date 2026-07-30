import os
import pickle

import faiss
import numpy as np


INDEX_PATH = "faiss_index.index"
METADATA_PATH = "faiss_metadata.pkl"


# ==========================================
# Create / Update FAISS Index
# ==========================================

def create_faiss_index(embeddings, chunks):

    if len(embeddings) == 0:
        return

    embeddings = np.array(
        embeddings
    ).astype("float32")

    # --------------------------------------
    # Existing Index
    # --------------------------------------

    if (
        os.path.exists(INDEX_PATH)
        and os.path.exists(METADATA_PATH)
    ):

        index = faiss.read_index(
            INDEX_PATH
        )

        with open(
            METADATA_PATH,
            "rb"
        ) as file:

            metadata = pickle.load(file)

    else:

        dimension = embeddings.shape[1]

        index = faiss.IndexFlatL2(
            dimension
        )

        metadata = []

    # --------------------------------------
    # Add New Embeddings
    # --------------------------------------

    index.add(
        embeddings
    )

    metadata.extend(
        chunks
    )

    # --------------------------------------
    # Save
    # --------------------------------------

    faiss.write_index(
        index,
        INDEX_PATH
    )

    with open(
        METADATA_PATH,
        "wb"
    ) as file:

        pickle.dump(
            metadata,
            file
        )


# ==========================================
# Load FAISS Index
# ==========================================

def load_faiss_index():

    if not os.path.exists(
        INDEX_PATH
    ):
        return None, None

    if not os.path.exists(
        METADATA_PATH
    ):
        return None, None

    index = faiss.read_index(
        INDEX_PATH
    )

    with open(
        METADATA_PATH,
        "rb"
    ) as file:

        metadata = pickle.load(
            file
        )

    return index, metadata


# ==========================================
# Delete Document From FAISS
# ==========================================

def delete_document_from_faiss(
    document_name
):

    index, metadata = load_faiss_index()

    # Nothing to delete
    if index is None or metadata is None:
        return False

    # --------------------------------------
    # Keep only other documents
    # --------------------------------------

    remaining_chunks = [

        chunk

        for chunk in metadata

        if chunk.get("document")
        != document_name

    ]

    # --------------------------------------
    # If nothing remains
    # --------------------------------------

    if not remaining_chunks:

        if os.path.exists(
            INDEX_PATH
        ):
            os.remove(
                INDEX_PATH
            )

        if os.path.exists(
            METADATA_PATH
        ):
            os.remove(
                METADATA_PATH
            )

        return True

    # --------------------------------------
    # Recreate embeddings
    # --------------------------------------

    from sentence_transformers import (
        SentenceTransformer
    )

    model = SentenceTransformer(
        "paraphrase-multilingual-MiniLM-L12-v2"
    )

    texts = [

        chunk["text"]

        for chunk in remaining_chunks

    ]

    embeddings = model.encode(
        texts,
        convert_to_numpy=True
    ).astype("float32")

    # --------------------------------------
    # Create fresh index
    # --------------------------------------

    dimension = embeddings.shape[1]

    new_index = faiss.IndexFlatL2(
        dimension
    )

    new_index.add(
        embeddings
    )

    # --------------------------------------
    # Save new index
    # --------------------------------------

    faiss.write_index(
        new_index,
        INDEX_PATH
    )

    with open(
        METADATA_PATH,
        "wb"
    ) as file:

        pickle.dump(
            remaining_chunks,
            file
        )

    return True


# ==========================================
# Search FAISS
# ==========================================

def search_faiss(
    query_embedding,
    top_k=5
):

    index, metadata = load_faiss_index()

    if index is None:
        return []

    if not metadata:
        return []

    query_embedding = np.array(
        [query_embedding]
    ).astype("float32")

    # Never request more results
    # than vectors actually exist
    top_k = min(
        top_k,
        index.ntotal
    )

    if top_k <= 0:
        return []

    distances, indices = index.search(
        query_embedding,
        top_k
    )

    results = []

    for distance, idx in zip(
        distances[0],
        indices[0]
    ):

        if idx == -1:
            continue

        result = metadata[idx].copy()

        result["distance"] = float(
            distance
        )

        results.append(
            result
        )

    return results