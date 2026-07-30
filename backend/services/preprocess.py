import re


class ImagePreprocessor:

    def __init__(self):
        pass


    def clean_text(self, text):

        text = text.replace("\n", " ")

        text = re.sub(
            r"\s+",
            " ",
            text
        )

        return text.strip()



    def chunk_text(
        self,
        text,
        chunk_size=500
    ):

        words = text.split()

        chunks = []

        for i in range(
            0,
            len(words),
            chunk_size
        ):

            chunk = " ".join(
                words[i:i+chunk_size]
            )

            chunks.append(chunk)

        return chunks



# Old function support
def clean_text(text):

    processor = ImagePreprocessor()

    return processor.clean_text(text)



def chunk_text(text, chunk_size=500):

    processor = ImagePreprocessor()

    return processor.chunk_text(
        text,
        chunk_size
    )