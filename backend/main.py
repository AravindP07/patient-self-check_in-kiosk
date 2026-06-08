from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from database import Base, engine, SessionLocal

import models
import schemas
import crud

from fastapi.middleware.cors import CORSMiddleware
# Create database table
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Patient Self Check-in Kiosk API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database session
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()

# Register patient
@app.post(
    "/api/patients",
    response_model=schemas.PatientResponse
)
def register_patient(
    patient: schemas.PatientCreate,
    db: Session = Depends(get_db)
):
    return crud.create_patient(db, patient)


# Get all patients or search
@app.get(
    "/api/patients",
    response_model=list[schemas.PatientResponse]
)
def get_patients(
    search: str = None,
    db: Session = Depends(get_db)
):

    if search:
        return crud.search_patient(db, search)

    return crud.get_all_patients(db)


# Get patient by ID
@app.get(
    "/api/patients/{patient_id}",
    response_model=schemas.PatientResponse
)
def get_patient(
    patient_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_patient_by_id(db, patient_id)

