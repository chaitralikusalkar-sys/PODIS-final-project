from services.embedding_service import create_embeddings


texts = [
    "Java supports inheritance",
    "Threads allow multiple tasks"
]


vectors = create_embeddings(texts)


print(vectors.shape)