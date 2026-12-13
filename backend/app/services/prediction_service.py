
from app.schemas.traffic_schema import TrafficInput


def predict_traffic(data: TrafficInput):
    return {
        "status": "model_not_trained",
        "message": (
            "Traffic data received successfully. "
            "Connect the trained Random Forest model "
            "to generate actual predictions."
        ),
        "prediction": None
    }
