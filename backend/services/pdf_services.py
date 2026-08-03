import fitz  # PyMuPDF


def extract_text_from_pdf(pdf_path):
    """
    Extracts text from every page of the PDF.
    Returns:
        - full_text (string)
        - total_pages (int)
    """

    document = fitz.open(pdf_path)

    full_text = ""

    for page in document:
        full_text += page.get_text()

    total_pages = len(document)

    document.close()

    return full_text, total_pages
