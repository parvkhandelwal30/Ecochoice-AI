import pickle

from config import MODEL_PATH


def load_model():

    with open(MODEL_PATH, "rb") as f:
        artifacts = pickle.load(f)

    return artifacts