
from fastapi import FastAPI  # type: ignore[import]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import]
from app.api.routes import router

app = FastAPI(
    title="TrafficVision API",
    description="Intelligent Urban Traffic Analytics and Prediction System",
    version="1.0.0"
)

# Allow the Vite development server to access FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")

@app.get("/")
def home():
    return {
        "message": "Welcome to TrafficVision Backend"
    }