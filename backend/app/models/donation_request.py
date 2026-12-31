from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.donation import Donation
    from app.models.user import User


class DonationRequest(Base):
    """Request made by a community member for a donated item."""

    __tablename__ = "donation_requests"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    donation_id: Mapped[int] = mapped_column(
        ForeignKey("donations.id", ondelete="CASCADE"), index=True, nullable=False
    )
    requester_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False
    )
    message: Mapped[str | None] = mapped_column(Text, nullable=True)
    status: Mapped[str] = mapped_column(
        String(40), default="Pending", server_default="Pending", nullable=False
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    donation: Mapped["Donation"] = relationship(
        "Donation", back_populates="requests"
    )
    requester: Mapped["User"] = relationship("User", back_populates="requests")
