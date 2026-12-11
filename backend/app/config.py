from pathlib import Path

# Chemins du projet
BASE_DIR = Path(__file__).resolve().parents[2]
MODELS_DIR = BASE_DIR / "models"
RESULTS_DIR = BASE_DIR / "results"
DATA_DIR = Path(__file__).resolve().parent / "data"

# Configuration de l'application
APP_NAME = "LeafCare AI"
APP_VERSION = "1.0.0"
APP_DESCRIPTION = (
    "API intelligente de détection des maladies "
    "des feuilles de tomate."
)

# Configuration du modèle
MODEL_PATH = MODELS_DIR / "mobilenetv2_finetuned.keras"
CLASS_NAMES_PATH = MODELS_DIR / "class_names.json"

# Configuration des images
IMAGE_SIZE = (224, 224)
MAX_FILE_SIZE = 10 * 1024 * 1024

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}

# Base de connaissances
DISEASES_PATH = DATA_DIR / "diseases.json"

MAX_IMAGE_PIXELS = 20_000_000