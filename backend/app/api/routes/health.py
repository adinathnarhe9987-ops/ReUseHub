from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.init_db import check_db_connection
from app.db.session import get_db

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Health Check")
async def health_check() -> dict[str, str]:
    """Return service health status and metadata."""
    return {
        "status": "ok",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@router.get("/health/db", summary="Database Health Check")
def database_health_check(db: Session = Depends(get_db)) -> dict[str, str]:
    """Verify database connectivity by executing a lightweight query."""
    try:
        check_db_connection(db)
    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection failed.",
        ) from exc

    return {
        "status": "ok",
        "database": "connected",
        "dialect": db.bind.dialect.name if db.bind is not None else "unknown",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
