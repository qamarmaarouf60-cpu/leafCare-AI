

import base64
import json

from io import BytesIO
from functools import lru_cache

import numpy as np
import tensorflow as tf
import matplotlib as mpl

from PIL import Image

from app.config import MODELS_DIR
from app.services.model_service import get_model_service


MAX_OVERLAY_SIZE = 1024


class GradCAMService:

    def __init__(self):

        self.model_service = get_model_service()
        self.model = self.model_service.model

        config_path = MODELS_DIR / "gradcam_config.json"

        with open(config_path, "r", encoding="utf-8") as file:
            self.config = json.load(file)

        self.target_layer = self.config["target_layer"]
        self.alpha = self.config["overlay_alpha"]

        self.base_model = self.model.get_layer(
            "mobilenetv2_1.00_224"
        )

        self.preprocessing_model = tf.keras.Model(
            inputs=self.model.inputs,
            outputs=self.model.get_layer("rescaling").output
        )

        target_conv = self.base_model.get_layer(
            self.target_layer
        )

        self.grad_model = tf.keras.Model(
            inputs=self.base_model.inputs,
            outputs=[
                target_conv.output,
                self.base_model.output
            ]
        )

        self.classifier_layers = self.model.layers[4:]

    def generate_heatmap(self, image_array, class_index=None):

        image_array = tf.convert_to_tensor(
            image_array,
            dtype=tf.float32
        )

        processed_image = self.preprocessing_model(
            image_array,
            training=False
        )

        with tf.GradientTape() as tape:

            tape.watch(processed_image)

            conv_outputs, features = self.grad_model(
                processed_image,
                training=False
            )

            x = features

            for layer in self.classifier_layers[:-1]:
                x = layer(x, training=False)

            final_dense = self.classifier_layers[-1]

            logits = tf.matmul(x, final_dense.kernel)

            if final_dense.use_bias:
                logits = logits + final_dense.bias

            probabilities = tf.nn.softmax(logits, axis=-1)

            if class_index is None:
                class_index = int(
                    tf.argmax(probabilities[0]).numpy()
                )

            class_score = logits[:, class_index]

        gradients = tape.gradient(
            class_score,
            conv_outputs
        )

        if gradients is None:
            raise RuntimeError(
                "Impossible de calculer les gradients."
            )

        pooled_gradients = tf.reduce_mean(
            gradients,
            axis=(0, 1, 2)
        )

        heatmap = tf.reduce_sum(
            conv_outputs[0] * pooled_gradients,
            axis=-1
        )

        heatmap = tf.maximum(heatmap, 0)

        heatmap = tf.math.divide_no_nan(
            heatmap,
            tf.reduce_max(heatmap)
        )

        return (
            heatmap.numpy(),
            probabilities.numpy()[0],
            class_index
        )

    def create_overlay(self, original_image, heatmap):

        # Copier l'image pour ne pas modifier l'original.
        display_image = original_image.copy()

        # Limiter la résolution de la visualisation Grad-CAM.
        # Les proportions de l'image sont conservées.
        display_image.thumbnail(
            (MAX_OVERLAY_SIZE, MAX_OVERLAY_SIZE),
            Image.Resampling.LANCZOS
        )

        display_image = display_image.convert("RGB")

        # Conversion NumPy après redimensionnement.
        original_array = (
            np.asarray(display_image, dtype=np.float32) / 255.0
        )

        heatmap_uint8 = np.uint8(
            np.clip(heatmap, 0, 1) * 255
        )

        heatmap_image = Image.fromarray(heatmap_uint8)

        heatmap_image = heatmap_image.resize(
            display_image.size,
            Image.Resampling.BILINEAR
        )

        resized_heatmap = (
            np.asarray(heatmap_image, dtype=np.float32) / 255.0
        )

        colormap = mpl.colormaps[self.config["colormap"]]

        colored_heatmap = colormap(
            resized_heatmap
        )[:, :, :3].astype(np.float32)

        overlay = (
            (1 - self.alpha) * original_array
            + self.alpha * colored_heatmap
        )

        overlay = np.uint8(
            np.clip(overlay, 0, 1) * 255
        )

        return Image.fromarray(overlay)

    @staticmethod
    def encode_image(image):

        buffer = BytesIO()

        image.save(buffer, format="PNG")

        encoded = base64.b64encode(
            buffer.getvalue()
        ).decode("utf-8")

        return f"data:image/png;base64,{encoded}"

    def explain(self, original_image, image_array, class_index=None):

        heatmap, probabilities, predicted_index = (
            self.generate_heatmap(
                image_array,
                class_index
            )
        )

        overlay = self.create_overlay(
            original_image,
            heatmap
        )

        return {
            "class_id": predicted_index,
            "target_layer": self.target_layer,
            "heatmap_resolution": list(heatmap.shape),
            "overlay": self.encode_image(overlay)
        }


@lru_cache(maxsize=1)
def get_gradcam_service():
    return GradCAMService()
