from datetime import datetime
from models import Patient


def generate_token(db, department):

    total_patients = db.query(Patient).count()

    prefixes = {
        "General Medicine": "GM",
        "Cardiology": "CARD",
        "Orthopedics": "ORTH",
        "Dermatology": "DERM",
        "Pediatrics": "PED",
        "Neurology": "NEU",
        "ENT": "ENT",
        "Ophthalmology": "OPH"
    }

    prefix = prefixes.get(
        department,
        "GEN"
    )

    return f"{prefix}-{total_patients + 1:03}"


def create_patient(db, patient_data):

    token = generate_token(
        db,
        patient_data.department
    )

    new_patient = Patient(
        name=patient_data.name,
        age=patient_data.age,
        gender=patient_data.gender,
        mobile=patient_data.mobile,
        address=patient_data.address,
        department=patient_data.department,
        doctor=patient_data.doctor,
        token=token,
        created_at=datetime.now()
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return new_patient


def get_all_patients(db):
    return db.query(Patient).all()


def get_patient_by_id(db, patient_id):
    return db.query(Patient).filter(
        Patient.id == patient_id
    ).first()


def search_patient(db, patient_name):
    return db.query(Patient).filter(
        Patient.name.contains(patient_name)
    ).all()