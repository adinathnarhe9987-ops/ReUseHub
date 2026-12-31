from sqlalchemy import text
from sqlalchemy.orm import Session

from app.db.base import Base
from app.db.session import engine

# Import models so SQLAlchemy registers all tables on Base.metadata
from app.models import Donation, DonationRequest, User  # noqa: F401


def init_db() -> None:
    """Create database tables if they do not already exist."""
    Base.metadata.create_all(bind=engine)


def check_db_connection(db: Session) -> bool:
    """Execute a lightweight query to verify database connectivity."""
    db.execute(text("SELECT 1"))
    return True
