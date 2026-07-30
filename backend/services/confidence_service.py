import math


def calculate_confidence(distance: float) -> float:
    """
    Convert FAISS L2 distance into a confidence percentage.
    """

    confidence = math.exp(-distance) * 100

    confidence = max(
        0,
        min(confidence, 100)
    )

    return round(confidence, 2)