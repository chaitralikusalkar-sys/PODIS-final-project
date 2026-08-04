import faiss
import numpy as np
import os
import pickle


def create_faiss_index(embeddings):

    embeddings = np.array(
        embeddings
    ).astype("float32")

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(
        dimension
    )

    index.add(embeddings)

    return index



def save_faiss_index(index, chunks):

    os.makedirs(
        "storage",
        exist_ok=True
    )

    faiss.write_index(
        index,
        "storage/document.index"
    )

    with open(
        "storage/chunks.pkl",
        "wb"
    ) as f:
        pickle.dump(
            chunks,
            f
        )



def load_faiss_index():

    index = faiss.read_index(
        "storage/document.index"
    )

    with open(
        "storage/chunks.pkl",
        "rb"
    ) as f:
        chunks = pickle.load(f)

    return index, chunks