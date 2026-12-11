
import json
import logging
from functools import lru_cache

import numpy as np
import tensorflow as tf

from app.config import MODEL_PATH, CLASS_NAMES_PATH, IMAGE_SIZE


logger = logging.getLogger(__name__)


class ModelService:

    def __init__(self):

        if not MODEL_PATH.is_file():
            raise FileNotFoundError(
                f"Modele introuvable : {MODEL_PATH}"
            )

        if not CLASS_NAMES_PATH.is_file():
            raise FileNotFoundError(
                f"Classes introuvables : {CLASS_NAMES_PATH}"
            )

        logger.info("Chargement du modele MobileNetV2...")

        self.model = tf.keras.models.load_model(
            MODEL_PATH,
            compile=False
        )

        with open(
            CLASS_NAMES_PATH,
            "r",
            encoding="utf-8"
        ) as file:
            self.class_names = json.load(file)

        self.num_classes = len(self.class_names)

        if self.model.output_shape[-1] != self.num_classes:
            raise ValueError(
                "Nombre de classes incompatible avec le modele."
            )

        if tuple(self.model.input_shape[1:]) != (*IMAGE_SIZE, 3):
            raise ValueError(
                "Dimensions d'entree incompatibles."
            )

        logger.info(
            "Modele charge avec succes : %s classes",
            self.num_classes
        )

    def predict(self, image_array):

        image_array = tf.convert_to_tensor(
            image_array,
            dtype=tf.float32
        )

        expected_shape = (1, *IMAGE_SIZE, 3)

        if tuple(image_array.shape) != expected_shape:
            raise ValueError(
                f"Dimensions attendues : {expected_shape}"
            )

        probabilities = self.model(
            image_array,
            training=False
        ).numpy()[0]

        predicted_index = int(np.argmax(probabilities))

        top3_indices = np.argsort(
            probabilities
        )[::-1][:3]

        top3 = [
            {
                "class_id": int(index),
                "class_name": self.class_names[int(index)],
                "confidence": float(probabilities[index])
            }
            for index in top3_indices
        ]

        return {
            "class_id": predicted_index,
            "predicted_class": self.class_names[predicted_index],
            "confidence": float(probabilities[predicted_index]),
            "top3": top3
        }


@lru_cache(maxsize=1)
def get_model_service():
    return ModelService()
