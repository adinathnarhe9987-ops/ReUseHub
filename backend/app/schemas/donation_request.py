from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class DonationRequestBase(BaseModel):
    donation_id: int
    message: str | None = Field(default=None, max_length=1000)


class DonationRequestCreate(DonationRequestBase):
    requester_id: int


class DonationRequestRead(DonationRequestBase):
    id: int
    requester_id: int
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
