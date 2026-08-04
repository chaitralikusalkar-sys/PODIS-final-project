import os
import json
import re


# ==========================================================
# Backward Compatible Function
# (Keeps support for existing code using chunk_text())
# ==========================================================
def chunk_text(text, chunk_size=500, overlap=100):
    chunks = []
    start = 0

    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start += chunk_size - overlap

    return chunks


class ChunkService:

    @staticmethod
    def clean_text(text: str):
        if not text:
            return ""

        text = text.replace("\n", " ")
        text = text.replace("\t", " ")
        text = re.sub(r"\s+", " ", text)

        return text.strip()

    @staticmethod
    def create_chunks(
        text,
        chunk_size=500,
        overlap=100
    ):
        text = ChunkService.clean_text(text)

        chunks = []

        start = 0
        chunk_id = 1

        while start < len(text):
            end = start + chunk_size

            chunk = text[start:end]

            chunks.append({
                "chunk_id": chunk_id,
                "text": chunk
            })

            start += chunk_size - overlap
            chunk_id += 1

        return chunks

    @staticmethod
    def prepare_document(
        filename,
        page,
        text
    ):
        chunk_list = ChunkService.create_chunks(text)

        data = []

        for chunk in chunk_list:
            data.append({
                "document": filename,
                "page": page,
                "chunk_id": chunk["chunk_id"],
                "text": chunk["text"]
            })

        return data

    @staticmethod
    def save_chunks(
        chunks,
        output_file
    ):
        folder = os.path.dirname(output_file)

        if folder:
            os.makedirs(folder, exist_ok=True)

        with open(
            output_file,
            "w",
            encoding="utf-8"
        ) as file:
            json.dump(
                chunks,
                file,
                indent=4,
                ensure_ascii=False
            )

        return output_file

    @staticmethod
    def load_chunks(json_file):
        with open(
            json_file,
            "r",
            encoding="utf-8"
        ) as file:
            return json.load(file)