from pydantic import BaseModel, Field
from typing import Optional


class PatientCreate(BaseModel):
    name: str
    age: int = Field(..., ge=1, le=120)
    gender: str
    mobile: str = Field(..., pattern=r"^\d{10}$")
    address: Optional[str] = ""
    department: str


class PatientResponse(PatientCreate):
    id: int
    token: str
    created_at: str

    class Config:
        from_attributes = True