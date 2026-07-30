import os
import fitz
import pytesseract

from PIL import Image
from pdf2image import convert_from_path

from services.preprocess import ImagePreprocessor
from services.chunk_service import ChunkService
from services.embedding_service import EmbeddingService


# ==============================
# Tesseract Path
# ==============================

pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)


# ==============================
# Poppler Path
# ==============================

POPPLER_PATH = (
    r"C:\Users\SAMRUDDHI\Downloads\Release-26.02.0-0\poppler-26.02.0\Library\bin"
)



class OCRService:


    # ==============================
    # Digital PDF Extraction
    # ==============================

    @staticmethod
    def extract_digital_pdf(pdf_path):

        document = fitz.open(pdf_path)

        text = ""

        for page in document:
            text += page.get_text()


        document.close()

        return text.strip()



    # ==============================
    # Scanned PDF OCR
    # ==============================

    @staticmethod
    def extract_scanned_pdf(pdf_path):

        images = convert_from_path(
            pdf_path,
            poppler_path=POPPLER_PATH
        )


        text = ""


        for image in images:

            processed_image = ImagePreprocessor.preprocess(
                image
            )


            page_text = pytesseract.image_to_string(
                processed_image
            )


            text += page_text + "\n"



        return text.strip()



    # ==============================
    # Image OCR
    # ==============================

    @staticmethod
    def extract_image(image_path):

        image = Image.open(
            image_path
        )


        processed_image = ImagePreprocessor.preprocess(
            image
        )


        text = pytesseract.image_to_string(
            processed_image
        )


        return text.strip()



    # ==============================
    # Main Processing Pipeline
    # ==============================

    @staticmethod
    def process(file_path):


        extension = os.path.splitext(
            file_path
        )[1].lower()


        filename = os.path.basename(
            file_path
        )



        # --------------------------
        # OCR
        # --------------------------

        if extension == ".pdf":


            text = OCRService.extract_digital_pdf(
                file_path
            )


            if len(text.strip()) > 30:

                ocr_engine = "Digital PDF"


            else:

                text = OCRService.extract_scanned_pdf(
                    file_path
                )

                ocr_engine = "Scanned PDF"



        else:


            text = OCRService.extract_image(
                file_path
            )

            ocr_engine = "Image OCR"



        # --------------------------
        # Text Chunking
        # --------------------------

        chunks = ChunkService.prepare_document(
            filename,
            1,
            text
        )



        # --------------------------
        # Generate Embeddings
        # --------------------------

        embeddings = EmbeddingService.generate_embeddings(
            chunks
        )



        # --------------------------
        # Save Embeddings
        # --------------------------

        embedding_path = (
            "embeddings/embeddings.npy"
        )


        EmbeddingService.save_embeddings(
            embeddings,
            embedding_path
        )



        # --------------------------
        # Response
        # --------------------------

        return {


            "filename": filename,


            "ocr_engine": ocr_engine,


            "text": text,


            "chunks": chunks,


            "embedding_path": embedding_path,


            "embedding_shape": list(
                embeddings.shape
            )

        }