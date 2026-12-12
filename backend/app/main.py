

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import (
    APP_NAME,
    APP_VERSION,
    APP_DESCRIPTION
)

from app.routes import (
    health,
    diseases,
    prediction
)


app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description=APP_DESCRIPTION
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(
    health.router,
    prefix="/api"
)

app.include_router(
    diseases.router,
    prefix="/api"
)

app.include_router(
    prediction.router,
    prefix="/api"
)


@app.get("/", tags=["Home"])
def root():

    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "message": "Bienvenue sur LeafCare AI",
        "status": "online",
        "documentation": "/docs"
    }
