"""FastAPI entrypoint for the PinkRibbon Python backend."""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.analysis_router import router as analysis_router
from routers.auth_router import router as auth_router

app = FastAPI(title="PinkRibbon Medical AI API", version="2.2.0")

_default_origins = (
    "http://localhost:5173,http://127.0.0.1:5173,"
    "http://localhost:5174,http://127.0.0.1:5174"
)
allowed_origins = [
    o.strip()
    for o in os.getenv("ALLOWED_ORIGINS", _default_origins).split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "backend": "python-fastapi"}


app.include_router(auth_router)
app.include_router(analysis_router)
