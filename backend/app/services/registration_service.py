from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models import Registration
from app.schemas import RegistrationCreate
from app.services.barcode_service import generate_unique_code, create_barcode_image


def create_registration(db: Session, data: RegistrationCreate) -> Registration:
    reg_code = generate_unique_code(db)
    barcode_path = create_barcode_image(reg_code)

    record = Registration(
        reg_code=reg_code,
        name=data.name,
        email=data.email,
        phone=data.phone,
        organization=data.organization,
        notes=data.notes,
        barcode_path=barcode_path,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_registration_by_id(db: Session, registration_id: int) -> Registration | None:
    return db.query(Registration).filter(Registration.id == registration_id).first()


def get_registration_by_code(db: Session, reg_code: str) -> Registration | None:
    return db.query(Registration).filter(Registration.reg_code == reg_code).first()


def list_registrations(
    db: Session, search: str | None = None, skip: int = 0, limit: int = 50
) -> tuple[int, list[Registration]]:
    query = db.query(Registration)
    if search:
        term = f"%{search}%"
        query = query.filter(
            or_(
                Registration.name.ilike(term),
                Registration.email.ilike(term),
                Registration.organization.ilike(term),
            )
        )
    total = query.count()
    items = query.order_by(Registration.created_at.desc()).offset(skip).limit(limit).all()
    return total, items
