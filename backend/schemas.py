from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class PatientCreate(BaseModel):

    name: str

    age: int = Field(
        ...,
        ge=1,
        le=120
    )

    gender: str

    mobile: str = Field(
        ...,
        pattern=r"^\d{10}$"
    )

    address: Optional[str] = ""

    department: str

    doctor: str


class PatientResponse(PatientCreate):

    id: int

    token: str

    created_at: datetime

    class Config:

        from_attributes = True

