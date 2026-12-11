
from fastapi import APIRouter, HTTPException

from app.schemas import DiseaseResponse
from app.services.disease_service import get_disease_service


router = APIRouter(
    prefix="/diseases",
    tags=["Diseases"]
)


@router.get(
    "",
    response_model=list[DiseaseResponse]
)
def get_all_diseases():

    service = get_disease_service()

    return service.get_all_diseases()


@router.get(
    "/{class_name}",
    response_model=DiseaseResponse
)
def get_disease(class_name: str):

    service = get_disease_service()

    try:
        return service.get_disease(class_name)

    except KeyError:
        raise HTTPException(
            status_code=404,
            detail="Maladie introuvable."
        )
