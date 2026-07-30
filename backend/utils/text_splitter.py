def split_text_into_chunks(pages, chunk_size=500):
    """
    Splits PDF text into meaningful chunks.

    Each chunk stores:
        - chunk_id
        - document name
        - page number
        - original text

    chunk_id is used later to find neighboring chunks
    and reconstruct a complete answer.
    """

    chunks = []

    global_chunk_id = 0

    for page in pages:

        document_name = page["document"]
        page_number = page["page"]
        text = page["text"]

        # ------------------------------------------
        # Clean text
        # ------------------------------------------

        text = text.strip()

        if not text:
            continue

        # ------------------------------------------
        # Split into paragraphs
        # ------------------------------------------

        paragraphs = [
            paragraph.strip()
            for paragraph in text.split("\n")
            if paragraph.strip()
        ]

        current_chunk = ""

        for paragraph in paragraphs:

            # --------------------------------------
            # Large paragraph
            # --------------------------------------

            if len(paragraph) > chunk_size:

                # Save current chunk first
                if current_chunk.strip():

                    chunks.append(
                        {
                            "chunk_id": global_chunk_id,
                            "document": document_name,
                            "page": page_number,
                            "text": current_chunk.strip()
                        }
                    )

                    global_chunk_id += 1

                    current_chunk = ""

                # Keep large paragraph complete
                chunks.append(
                    {
                        "chunk_id": global_chunk_id,
                        "document": document_name,
                        "page": page_number,
                        "text": paragraph
                    }
                )

                global_chunk_id += 1

                continue

            # --------------------------------------
            # Add paragraph
            # --------------------------------------

            if not current_chunk:

                current_chunk = paragraph

            elif (
                len(current_chunk)
                + 1
                + len(paragraph)
                <= chunk_size
            ):

                current_chunk += " " + paragraph

            else:

                chunks.append(
                    {
                        "chunk_id": global_chunk_id,
                        "document": document_name,
                        "page": page_number,
                        "text": current_chunk.strip()
                    }
                )

                global_chunk_id += 1

                current_chunk = paragraph

        # ------------------------------------------
        # Save remaining chunk
        # ------------------------------------------

        if current_chunk.strip():

            chunks.append(
                {
                    "chunk_id": global_chunk_id,
                    "document": document_name,
                    "page": page_number,
                    "text": current_chunk.strip()
                }
            )

            global_chunk_id += 1

    return chunks