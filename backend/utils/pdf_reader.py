from pathlib import Path

from pypdf import PdfReader

import pytesseract
from pdf2image import convert_from_path

# Tesseract Location
pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)


def extract_text_from_pdf(pdf_path: str):
    """
    Extract text from PDF.

    1. Try normal PDF extraction.
    2. If no text exists, automatically run OCR.
    3. Supports English + Hindi + Marathi.

    Returns:

    [
        {
            "document": "...",
            "page": 1,
            "text": "..."
        }
    ]
    """

    reader = PdfReader(pdf_path)

    document_name = Path(pdf_path).name

    pages = []

    for page_number, page in enumerate(reader.pages, start=1):

        text = page.extract_text()

        print(f"\n========== PAGE {page_number} ==========")

        # -----------------------------------------
        # Digital PDF
        # -----------------------------------------

        if text and len(text.strip()) > 30:

            print("✅ Digital text detected.")

            pages.append(
                {
                    "document": document_name,
                    "page": page_number,
                    "text": text.strip()
                }
            )

        # -----------------------------------------
        # OCR Fallback
        # -----------------------------------------

        else:

            print("📄 No digital text found.")
            print("🔍 Running OCR...")

            try:

                images = convert_from_path(
                    pdf_path,
                    first_page=page_number,
                    last_page=page_number,
                    poppler_path=r"C:\poppler\Library\bin"
                )

                if images:

                    ocr_text = pytesseract.image_to_string(
                        images[0],
                        lang="eng+hin+mar"
                    )

                    print("✅ OCR Complete")
                    
                    print("\n========== OCR TEXT ==========")
                    print(ocr_text[:1000])
                    print("==============================")   

                    pages.append(
                        {
                            "document": document_name,
                            "page": page_number,
                            "text": ocr_text.strip()
                        }
                    )

            except Exception as e:

                print("OCR Error:", e)

    return pages