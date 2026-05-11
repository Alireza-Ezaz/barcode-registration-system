from datetime import datetime
from pydantic import BaseModel, EmailStr, field_validator


class RegistrationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    organization: str | None = None
    notes: str | None = None

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Name must not be empty")
        return v.strip()


class RegistrationResponse(BaseModel):
    id: int
    reg_code: str
    name: str
    email: str
    phone: str | None
    organization: str | None
    notes: str | None
    barcode_path: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class RegistrationListResponse(BaseModel):
    total: int
    items: list[RegistrationResponse]
