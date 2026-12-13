
from pydantic import BaseModel, Field  # type: ignore[import-not-found]


class TrafficInput(BaseModel):
    vehicle_count: int = Field(ge=0)
    average_speed: float = Field(ge=0)
    hour: int = Field(ge=0, le=23)
    road_occupancy: float = Field(ge=0, le=100)


class TrafficResponse(BaseModel):
    status: str
    message: str
    input_data: TrafficInput
    prediction: str | None = None
