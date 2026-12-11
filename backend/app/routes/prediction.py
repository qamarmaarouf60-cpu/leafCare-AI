
import logging
import time

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    HTTPException
)

from app.config import MAX_FILE_SIZE
from app.schemas import PredictionResponse

from app.services.image_service import ImageService
from app.services.model_service import get_model_service
from app.services.gradcam_service import get_gradcam_service
from app.services.disease_service import get_disease_service


logger = logging.getLogger(__name__)

router = APIRouter(tags=["Prediction"])


@router.post(
    "/predict",
    response_model=PredictionResponse
)
def predict(
    file: UploadFile = File(...),
    include_gradcam: bool = Form(True)
):

    start_time = time.perf_counter()

    try:

        filename = file.filename or ""

        image_bytes = file.file.read(MAX_FILE_SIZE + 1)

        if len(image_bytes) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="La taille maximale est de 10 Mo."
            )

        original_image, image_array = (
            ImageService.prepare_image(
                filename,
                image_bytes
            )
        )

        model_service = get_model_service()
        disease_service = get_disease_service()

        prediction = model_service.predict(
            image_array
        )

        disease = disease_service.get_disease(
            prediction["predicted_class"]
        )

        top3 = []

        for item in prediction["top3"]:

            disease_info = disease_service.get_disease(
                item["class_name"]
            )

            top3.append({
                **item,
                "name_fr": disease_info["name_fr"]
            })

        gradcam_result = None

        if include_gradcam:

            gradcam_service = get_gradcam_service()

            gradcam_result = gradcam_service.explain(
                original_image,
                image_array,
                prediction["class_id"]
            )

        processing_time = (
            time.perf_counter() - start_time
        ) * 1000

        return {
            "success": True,
            "filename": filename,
            "model": "MobileNetV2 Fine-tuned",
            "class_id": prediction["class_id"],
            "predicted_class": prediction["predicted_class"],
            "confidence": prediction["confidence"],
            "confidence_percentage": round(
                prediction["confidence"] * 100,
                2
            ),
            "top3": top3,
            "disease": disease,
            "gradcam": gradcam_result,
            "processing_time_ms": round(
                processing_time,
                2
            ),
            "disclaimer": (
                "Cette prediction est une aide au diagnostic. "
                "Le modele est specialise dans les feuilles "
                "de tomate et ne remplace pas un expert agricole."
            )
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error

    except Exception as error:

        logger.exception(
            "Erreur pendant la prediction."
        )

        raise HTTPException(
            status_code=500,
            detail="Une erreur interne est survenue."
        ) from error

    finally:
        file.file.close()
