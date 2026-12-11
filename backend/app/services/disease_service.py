
import json

from functools import lru_cache

from app.config import DISEASES_PATH
from app.services.model_service import get_model_service


class DiseaseService:

    def __init__(self):

        if not DISEASES_PATH.is_file():
            raise FileNotFoundError(
                f"Base de connaissances introuvable : {DISEASES_PATH}"
            )

        with open(
            DISEASES_PATH,
            "r",
            encoding="utf-8"
        ) as file:
            self.diseases = json.load(file)

        class_names = get_model_service().class_names

        if set(self.diseases.keys()) != set(class_names):
            raise ValueError(
                "Les maladies ne correspondent pas aux classes du modele."
            )

        for index, class_name in enumerate(class_names):

            if self.diseases[class_name]["id"] != index:
                raise ValueError(
                    f"Identifiant incorrect : {class_name}"
                )

    def get_disease(self, class_name):

        disease = self.diseases.get(class_name)

        if disease is None:
            raise KeyError(
                f"Classe inconnue : {class_name}"
            )

        return {
            "class_name": class_name,
            **disease
        }

    def get_all_diseases(self):

        return [
            {
                "class_name": class_name,
                **disease
            }
            for class_name, disease in sorted(
                self.diseases.items(),
                key=lambda item: item[1]["id"]
            )
        ]


@lru_cache(maxsize=1)
def get_disease_service():
    return DiseaseService()
