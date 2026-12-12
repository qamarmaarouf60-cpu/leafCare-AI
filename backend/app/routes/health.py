
import logging

from fastapi import APIRouter, Response, status

from app.config import (
    APP_NAME,
    APP_VERSION,
    MODEL_PATH,
    CLASS_NAMES_PATH,
    IMAGE_SIZE
)

from app.services.model_service import get_model_service


router = APIRouter(tags=["Health"])

logger = logging.getLogger(__name__)

EXPECTED_CLASSES = 10


@router.get(
    "/health",
    responses={
        503: {
            "description": "Service temporairement indisponible"
        }
    }
)
def health_check(response: Response):

    model_file_exists = MODEL_PATH.is_file()
    class_names_file_exists = CLASS_NAMES_PATH.is_file()

    health = {
        "status": "online",
        "application": APP_NAME,
        "version": APP_VERSION,
        "model_file_exists": model_file_exists,
        "class_names_file_exists": class_names_file_exists,
        "model_loaded": False,
        "number_of_classes": None,
        "expected_classes": EXPECTED_CLASSES,
        "classes_valid": False,
        "input_shape_valid": False,
        "output_shape_valid": False,
        "ready": False,
        "message": ""
    }

    # Verification des fichiers necessaires.
    if not model_file_exists or not class_names_file_exists:

        health["status"] = "unavailable"

        health["message"] = (
            "Les fichiers necessaires au modele sont indisponibles."
        )

        response.status_code = (
            status.HTTP_503_SERVICE_UNAVAILABLE
        )

        return health

    try:

        # Recuperation du modele depuis le cache.
        model_service = get_model_service()

        health["model_loaded"] = True

        health["number_of_classes"] = (
            model_service.num_classes
        )

        class_names = model_service.class_names

        # Verification des classes.
        health["classes_valid"] = (
            isinstance(class_names, list)
            and len(class_names) == EXPECTED_CLASSES
            and all(
                isinstance(name, str) and name.strip()
                for name in class_names
            )
            and len(set(class_names)) == EXPECTED_CLASSES
        )

        # Verification des dimensions d'entree.
        health["input_shape_valid"] = (
            tuple(model_service.model.input_shape[1:])
            == (*IMAGE_SIZE, 3)
        )

        # Verification des dimensions de sortie.
        health["output_shape_valid"] = (
            model_service.model.output_shape[-1]
            == EXPECTED_CLASSES
        )

        health["ready"] = all([
            health["model_loaded"],
            health["classes_valid"],
            health["input_shape_valid"],
            health["output_shape_valid"]
        ])

        if health["ready"]:

            health["message"] = (
                "Le modele est charge et pret pour la prediction."
            )

        else:

            health["status"] = "unavailable"

            health["message"] = (
                "La configuration du modele est incompatible."
            )

            response.status_code = (
                status.HTTP_503_SERVICE_UNAVAILABLE
            )

    except Exception:

        logger.exception(
            "Echec de la verification du modele."
        )

        health["status"] = "unavailable"

        health["message"] = (
            "Impossible de charger ou de verifier le modele."
        )

        response.status_code = (
            status.HTTP_503_SERVICE_UNAVAILABLE
        )

    return health
