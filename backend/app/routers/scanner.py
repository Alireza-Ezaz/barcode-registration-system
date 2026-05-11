from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import RegistrationResponse
from app.services import registration_service

router = APIRouter()


@router.get("/scan/{reg_code}", response_model=RegistrationResponse)
def scan_code(reg_code: str, db: Session = Depends(get_db)):
    record = registration_service.get_registration_by_code(db, reg_code)
    if not record:
        raise HTTPException(status_code=404, detail=f"No registration found for code: {reg_code}")
    return record
