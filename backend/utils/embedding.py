from sentence_transformers import SentenceTransformer


# Load the embedding model only once
model = SentenceTransformer(
    "paraphrase-multilingual-MiniLM-L12-v2"
)


def create_embeddings(chunks):
    """
    Converts text chunks into vector embeddings while
    keeping document metadata.

    Parameters:
        chunks -> List of dictionaries:

        [
            {
                "document": "ai.pdf",
                "page": 1,
                "text": "chunk text..."
            }
        ]

    Returns:
        embeddings, chunks

        embeddings:
        [
            [0.23, 0.45, ...]
        ]

        chunks:
        [
            {
                "document": "ai.pdf",
                "page": 1,
                "text": "chunk text..."
            }
        ]
    """

    # Extract only text for embedding generation
    texts = [
        chunk["text"]
        for chunk in chunks
    ]

    # Create vector embeddings
    embeddings = model.encode(
        texts,
        convert_to_numpy=True
    )

    # Return embeddings along with original metadata
    return embeddings, chunks