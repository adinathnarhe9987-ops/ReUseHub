from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class UserBase(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    email: str = Field(..., max_length=255)
    phone: str | None = Field(default=None, max_length=20)
    location: str | None = Field(default=None, max_length=120)


class UserCreate(UserBase):
    password: str = Field(..., min_length=6, max_length=128)


class UserRead(UserBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
