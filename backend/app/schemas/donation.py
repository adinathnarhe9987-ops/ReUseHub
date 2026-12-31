from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class DonationBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=150)
    description: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=80)
    condition: str = Field(..., min_length=1, max_length=60)
    location: str = Field(..., min_length=1, max_length=120)
    image_url: str | None = Field(default=None, max_length=500)


class DonationCreate(DonationBase):
    donor_id: int


class DonationRead(DonationBase):
    id: int
    status: str
    donor_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
