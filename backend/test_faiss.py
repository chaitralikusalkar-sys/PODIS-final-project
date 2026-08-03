from services.embedding_service import create_embeddings
from services.faiss_service import create_faiss_index


texts = [
    "Java supports inheritance",
    "Threads allow multiple tasks",
    "Synchronization prevents data corruption"
]


embeddings = create_embeddings(texts)

index = create_faiss_index(
    embeddings
)


print("Total vectors:", index.ntotal)