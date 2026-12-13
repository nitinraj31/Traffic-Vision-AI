
from fastapi import APIRouter
from app.schemas.traffic_schema import (
    TrafficInput,
    TrafficResponse
)
from app.services.prediction_service import predict_traffic

router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "status": "success",
        "message": "TrafficVision API is running"
    }

@router.post("/predict", response_model=TrafficResponse)
def predict(data: TrafficInput):
    result = predict_traffic(data)

    return TrafficResponse(
        status=result["status"],
        message=result["message"],
        input_data=data,
        prediction=result["prediction"]
    )