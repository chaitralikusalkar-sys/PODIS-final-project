from sentence_transformers import SentenceTransformer
import numpy as np
import os


# ==========================================================
# Load Embedding Model Once
# ==========================================================

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


class EmbeddingService:

    @staticmethod
    def generate_embeddings(chunks):
        """
        Generate embeddings for a list of text chunks.
        Supports both:
        - List[str]
        - List[dict] where each dict contains a 'text' field.
        """

        texts = []

        for chunk in chunks:
            if isinstance(chunk, dict):
                texts.append(chunk.get("text", ""))
            else:
                texts.append(chunk)

        embeddings = model.encode(texts)

        return np.array(
            embeddings,
            dtype="float32"
        )

    @staticmethod
    def generate_question_embedding(question):
        """
        Generate embedding for a user question.
        """

        embedding = model.encode([question])

        return np.array(
            embedding,
            dtype="float32"
        )

    @staticmethod
    def save_embeddings(
        embeddings,
        path=None
    ):
        """
        Save embeddings to a .npy file.
        """

        if path is None:
            path = "embeddings/embeddings.npy"

        os.makedirs(
            os.path.dirname(path),
            exist_ok=True
        )

        np.save(path, embeddings)

        return path


# ==========================================================
# Backward Compatibility Functions
# ==========================================================

def create_embeddings(chunks):
    """
    Existing API used by older code.
    """
    return EmbeddingService.generate_embeddings(chunks)


def generate_question_embedding(question):
    """
    Existing API used by older code.
    """
    return EmbeddingService.generate_question_embedding(question)


def save_embeddings(embeddings):
    """
    Existing API used by older code.
    """
    return EmbeddingService.save_embeddings(embeddings)