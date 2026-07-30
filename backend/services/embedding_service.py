from sentence_transformers import SentenceTransformer
import numpy as np
import os


class EmbeddingService:

    model = SentenceTransformer(
        "all-MiniLM-L6-v2"
    )


    @staticmethod
    def generate_embeddings(chunks):

        texts = []

        for chunk in chunks:

            if isinstance(chunk, dict):
                texts.append(
                    chunk.get("text", "")
                )
            else:
                texts.append(chunk)


        embeddings = EmbeddingService.model.encode(
            texts
        )

        return np.array(
            embeddings
        ).astype("float32")


    @staticmethod
    def generate_question_embedding(question):

        embedding = EmbeddingService.model.encode(
            [question]
        )

        return np.array(
            embedding
        ).astype("float32")


    @staticmethod
    def save_embeddings(
        embeddings,
        path=None
    ):

        if path is None:

            path = "embeddings/embeddings.npy"


        os.makedirs(
            os.path.dirname(path),
            exist_ok=True
        )


        np.save(
            path,
            embeddings
        )


        return path



# backward compatibility

def create_embeddings(chunks):

    return EmbeddingService.generate_embeddings(
        chunks
    )


def generate_question_embedding(question):

    return EmbeddingService.generate_question_embedding(
        question
    )


def save_embeddings(embeddings):

    return EmbeddingService.save_embeddings(
        embeddings
    )