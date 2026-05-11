from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import RegistrationCreate, RegistrationResponse, RegistrationListResponse
from app.services import registration_service

router = APIRouter()


@router.post("", response_model=RegistrationResponse, status_code=201)
def create_registration(data: RegistrationCreate, db: Session = Depends(get_db)):
    return registration_service.create_registration(db, data)


@router.get("", response_model=RegistrationListResponse)
def list_registrations(
    search: str | None = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    db: Session = Depends(get_db),
):
    total, items = registration_service.list_registrations(db, search=search, skip=skip, limit=limit)
    return RegistrationListResponse(total=total, items=items)


@router.get("/{registration_id}", response_model=RegistrationResponse)
def get_registration(registration_id: int, db: Session = Depends(get_db)):
    record = registration_service.get_registration_by_id(db, registration_id)
    if not record:
        raise HTTPException(status_code=404, detail="Registration not found")
    return record
