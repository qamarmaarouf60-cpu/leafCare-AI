from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import (
    APP_NAME,
    APP_VERSION,
    APP_DESCRIPTION
)

from app.routes import health

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description=APP_DESCRIPTION
)

# Autoriser la communication avec le frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Routes de l'application
app.include_router(health.router, prefix="/api")


@app.get("/", tags=["Home"])
def root():
    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "message": "Bienvenue sur LeafCare AI",
        "documentation": "/docs",
        "status": "online"
    } 