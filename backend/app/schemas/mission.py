from pydantic import BaseModel


class MissionCreate(BaseModel):
    mission_code: str
    mission_type: str
    description: str | None = None


class MissionResponse(BaseModel):
    id: int
    mission_code: str
    mission_type: str
    description: str | None
    status: str

    model_config = {
        "from_attributes": True
    }