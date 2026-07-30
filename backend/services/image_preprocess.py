import cv2
import os


def preprocess_image(input_path: str):
    """
    Preprocess image before OCR.

    Steps:
    1. Read Image
    2. Convert to Grayscale
    3. Resize (Bilinear)
    4. Noise Reduction
    5. Adaptive Threshold
    6. Contrast Enhancement
    7. Save Processed Image
    """

    # Read image
    image = cv2.imread(input_path)

    if image is None:
        raise Exception("Unable to read image.")

    # Convert to grayscale
    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    # Resize (Bilinear interpolation)
    gray = cv2.resize(
        gray,
        None,
        fx=2,
        fy=2,
        interpolation=cv2.INTER_LINEAR
    )

    # Noise Reduction
    gray = cv2.GaussianBlur(
        gray,
        (5, 5),
        0
    )

    # Contrast Enhancement
    gray = cv2.equalizeHist(gray)

    # Adaptive Thresholding
    processed = cv2.adaptiveThreshold(
        gray,
        255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        11,
        2
    )

    # Save processed image
    filename = os.path.basename(input_path)

    processed_folder = "processed"

    os.makedirs(
        processed_folder,
        exist_ok=True
    )

    output_path = os.path.join(
        processed_folder,
        filename
    )

    cv2.imwrite(
        output_path,
        processed
    )

    return output_path