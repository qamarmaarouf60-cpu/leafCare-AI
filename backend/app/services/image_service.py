
from pathlib import Path
from io import BytesIO

import tensorflow as tf
from PIL import Image, UnidentifiedImageError

from app.config import (
    IMAGE_SIZE,
    MAX_FILE_SIZE,
    ALLOWED_EXTENSIONS,
    MAX_IMAGE_PIXELS
)


class ImageService:

    @staticmethod
    def validate_image(filename, image_bytes):

        extension = Path(filename).suffix.lower()

        if extension not in ALLOWED_EXTENSIONS:
            raise ValueError(
                "Format non autorise. Utilisez JPG, JPEG ou PNG."
            )

        if not image_bytes:
            raise ValueError("Le fichier est vide.")

        if len(image_bytes) > MAX_FILE_SIZE:
            raise ValueError(
                "La taille maximale autorisee est de 10 Mo."
            )

        is_jpeg = image_bytes.startswith(b"\xff\xd8\xff")
        is_png = image_bytes.startswith(b"\x89PNG\r\n\x1a\n")

        if extension in {".jpg", ".jpeg"} and not is_jpeg:
            raise ValueError(
                "Le contenu du fichier JPEG est invalide."
            )

        if extension == ".png" and not is_png:
            raise ValueError(
                "Le contenu du fichier PNG est invalide."
            )

        try:
            with Image.open(BytesIO(image_bytes)) as image:
                width, height = image.size

                if width * height > MAX_IMAGE_PIXELS:
                    raise ValueError(
                        "Les dimensions de l'image sont trop grandes."
                    )

                image.verify()

        except (
            UnidentifiedImageError,
            OSError,
            Image.DecompressionBombError
        ) as error:
            raise ValueError(
                "Image invalide ou dimensions excessives."
            ) from error

    @staticmethod
    def prepare_image(filename, image_bytes):

        ImageService.validate_image(filename, image_bytes)

        try:
            image = tf.io.decode_image(
                image_bytes,
                channels=3,
                expand_animations=False
            )

            original_image = Image.fromarray(image.numpy())

            resized_image = tf.image.resize(
                image,
                IMAGE_SIZE,
                method="bilinear"
            )

            resized_image = tf.cast(
                resized_image,
                tf.float32
            )

            image_array = tf.expand_dims(
                resized_image,
                axis=0
            )

            return original_image, image_array

        except (tf.errors.OpError, ValueError) as error:
            raise ValueError(
                "Impossible de lire cette image."
            ) from error
