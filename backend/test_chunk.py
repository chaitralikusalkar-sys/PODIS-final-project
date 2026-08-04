from services.chunk_service import chunk_text

sample = """
Java is a high-level programming language.
It is object-oriented.
It is platform-independent.
"""

chunks = chunk_text(sample)

for i, chunk in enumerate(chunks):
    print(f"\nChunk {i+1}")
    print(chunk)