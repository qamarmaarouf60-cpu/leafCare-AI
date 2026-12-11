
from pydantic import BaseModel, Field


class DiseaseResponse(BaseModel):

    class_name: str
    id: int
    name_fr: str
    name_en: str
    category: str
    pathogen: str | None
    description: str
    symptoms: list[str]
    recommendations: list[str]
    prevention: list[str]
    is_healthy: bool


class TopPrediction(BaseModel):

    class_id: int
    class_name: str
    name_fr: str
    confidence: float = Field(ge=0, le=1)


class GradCAMResponse(BaseModel):

    class_id: int
    target_layer: str
    heatmap_resolution: list[int]
    overlay: str


class PredictionResponse(BaseModel):

    success: bool
    filename: str
    model: str
    class_id: int
    predicted_class: str
    confidence: float = Field(ge=0, le=1)
    confidence_percentage: float = Field(ge=0, le=100)
    top3: list[TopPrediction]
    disease: DiseaseResponse
    gradcam: GradCAMResponse | None = None
    processing_time_ms: float
    disclaimer: str
