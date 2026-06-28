import numpy as np
import pandas as pd


# -----------------------------------------------------
# Category Similarity
# -----------------------------------------------------

def category_similarity(category1, category2):

    if pd.isna(category1) or pd.isna(category2):
        return 0.0

    return 1.0 if str(category1).strip().lower() == str(category2).strip().lower() else 0.0


# -----------------------------------------------------
# Brand Similarity
# -----------------------------------------------------

def brand_similarity(brand1, brand2):

    if pd.isna(brand1) or pd.isna(brand2):
        return 0.0

    return 1.0 if str(brand1).strip().lower() == str(brand2).strip().lower() else 0.0


# -----------------------------------------------------
# Material Similarity (Jaccard Similarity)
# -----------------------------------------------------

def material_similarity(material1, material2):

    if pd.isna(material1) or pd.isna(material2):
        return 0.0

    set1 = set(
        x.strip().lower()
        for x in str(material1).split(",")
        if x.strip()
    )

    set2 = set(
        x.strip().lower()
        for x in str(material2).split(",")
        if x.strip()
    )

    if len(set1) == 0 or len(set2) == 0:
        return 0.0

    intersection = len(set1.intersection(set2))
    union = len(set1.union(set2))

    return intersection / union


# -----------------------------------------------------
# Price Similarity
# -----------------------------------------------------

def price_similarity(price1, price2):

    try:

        price1 = float(price1)
        price2 = float(price2)

    except Exception:

        return 0.5

    maximum = max(price1, price2)

    if maximum == 0:
        return 0.0

    difference = abs(price1 - price2)

    similarity = 1 - (difference / maximum)

    return max(0.0, similarity)


# -----------------------------------------------------
# Rating Normalization
# -----------------------------------------------------

def normalize_rating(rating):

    try:

        rating = float(rating)

    except Exception:

        return 0.0

    rating = min(max(rating, 0), 5)

    return rating / 5


# -----------------------------------------------------
# Safe Float Conversion
# -----------------------------------------------------

def safe_float(value, default=0.0):

    try:
        return float(value)
    except Exception:
        return default