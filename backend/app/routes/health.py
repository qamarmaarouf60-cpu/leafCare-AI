from fastapi import APIRouter

from app.config import (
    APP_NAME,
    APP_VERSION,
    MODEL_PATH,
    CLASS_NAMES_PATH
)

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check():
    return {
        "status": "online",
        "application": APP_NAME,
        "version": APP_VERSION,
        "model_file_exists": MODEL_PATH.is_file(),
        "class_names_file_exists": CLASS_NAMES_PATH.is_file()
    }