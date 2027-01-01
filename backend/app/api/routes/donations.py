

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.donation import Donation
from app.models.user import User
from app.schemas.donation import DonationCreate, DonationRead, DonationUpdate

router = APIRouter(tags=["Donations"])


@router.post(
    "/",
    response_model=DonationRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create a donation",
)
def create_donation(
    payload: DonationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Donation:
    donation = Donation(
        **payload.model_dump(),
        donor_id=current_user.id,
    )
    db.add(donation)
    db.commit()
    db.refresh(donation)
    return donation


@router.get(
    "/",
    response_model=list[DonationRead],
    summary="Get all donations",
)
def get_donations(
    db: Session = Depends(get_db),
) -> list[Donation]:
    return list(
        db.scalars(
            select(Donation).order_by(Donation.created_at.desc())
        ).all()
    )


@router.get(
    "/{donation_id}",
    response_model=DonationRead,
    summary="Get donation by ID",
)
def get_donation(
    donation_id: int,
    db: Session = Depends(get_db),
) -> Donation:
    donation = db.get(Donation, donation_id)

    if donation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Donation not found.",
        )

    return donation


@router.patch(
    "/{donation_id}",
    response_model=DonationRead,
    summary="Update your donation",
)
def update_donation(
    donation_id: int,
    payload: DonationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Donation:
    donation = db.get(Donation, donation_id)

    if donation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Donation not found.",
        )

    if donation.donor_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own donations.",
        )

    update_data = payload.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        if value is None and field != "image_url":
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=f"{field} cannot be null.",
            )
        setattr(donation, field, value)

    db.commit()
    db.refresh(donation)
    return donation


@router.delete(
    "/{donation_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete your donation",
)
def delete_donation(
    donation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Response:
    donation = db.get(Donation, donation_id)

    if donation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Donation not found.",
        )

    if donation.donor_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own donations.",
        )

    db.delete(donation)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
