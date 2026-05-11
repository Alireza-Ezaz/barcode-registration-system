"""Seed the database with 20 fake registrations for testing."""
import sys
import os

# Run from backend/ directory: python seed.py
sys.path.insert(0, os.path.dirname(__file__))

from faker import Faker
from app.database import Base, engine, SessionLocal
from app.models import Registration  # noqa: F401 — needed for Base.metadata
from app.schemas import RegistrationCreate
from app.services.registration_service import create_registration

fake = Faker()

SAMPLE_ORGS = [
    "Acme Corp", "Bright Futures NGO", "Tech Innovations Ltd",
    "Green Earth Foundation", "City Medical Center", "Sunrise Academy",
    "Global Trade Inc", "Community Health Hub", "NextGen Startup",
    "Urban Planning Bureau",
]


def seed(count: int = 20):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        created = []
        for i in range(count):
            data = RegistrationCreate(
                name=fake.name(),
                email=fake.unique.email(),
                phone=fake.phone_number()[:20],
                organization=SAMPLE_ORGS[i % len(SAMPLE_ORGS)],
                notes=fake.sentence() if i % 3 == 0 else None,
            )
            record = create_registration(db, data)
            created.append(record.reg_code)
            if (i + 1) % 5 == 0:
                print(f"  ... seeded {i + 1}/{count}")

        print(f"\nSeeded {count} registrations.")
        print(f"Codes: {created[0]} to {created[-1]}")
    finally:
        db.close()


if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 20
    print(f"Seeding {count} registrations...")
    seed(count)
