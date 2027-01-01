from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.donation import Donation
from app.models.donation_request import DonationRequest
from app.models.user import User
from app.schemas.donation_request import (
    DonationRequestCreate,
    DonationRequestRead,
)

router = APIRouter(tags=["Donation Requests"])


@router.post(
    "/",
    response_model=DonationRequestRead,
    status_code=status.HTTP_201_CREATED,
)
def create_request(
    payload: DonationRequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    donation = db.get(Donation, payload.donation_id)

    if donation is None:
        raise HTTPException(status_code=404, detail="Donation not found.")

    if donation.donor_id == current_user.id:
        raise HTTPException(
            status_code=400,
            detail="You cannot request your own donation.",
        )

    if donation.status != "Available":
        raise HTTPException(
            status_code=400,
            detail="This donation is not available.",
        )

    existing = db.scalar(
        select(DonationRequest).where(
            DonationRequest.donation_id == payload.donation_id,
            DonationRequest.requester_id == current_user.id,
            DonationRequest.status == "Pending",
        )
    )

    if existing:
        raise HTTPException(
            status_code=409,
            detail="You already have a pending request for this donation.",
        )

    request = DonationRequest(
        donation_id=payload.donation_id,
        requester_id=current_user.id,
        message=payload.message,
    )

    db.add(request)
    db.commit()
    db.refresh(request)
    return request


@router.get("/", response_model=list[DonationRequestRead])
def get_my_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list(
        db.scalars(
            select(DonationRequest)
            .where(DonationRequest.requester_id == current_user.id)
            .order_by(DonationRequest.created_at.desc())
        ).all()
    )


@router.get("/{request_id}", response_model=DonationRequestRead)
def get_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    request = db.get(DonationRequest, request_id)

    if request is None:
        raise HTTPException(status_code=404, detail="Request not found.")

    if (
        request.requester_id != current_user.id
        and request.donation.donor_id != current_user.id
    ):
        raise HTTPException(status_code=403, detail="Access denied.")

    return request


@router.patch("/{request_id}/status", response_model=DonationRequestRead)
def update_request_status(
    request_id: int,
    new_status: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    request = db.get(DonationRequest, request_id)

    if request is None:
        raise HTTPException(status_code=404, detail="Request not found.")

    if request.donation.donor_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only the donor can update request status.",
        )

    if request.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="This request has already been processed.",
        )

    if new_status not in {"Accepted", "Rejected"}:
        raise HTTPException(
            status_code=422,
            detail="Status must be Accepted or Rejected.",
        )

    request.status = new_status

    db.commit()
    db.refresh(request)
    return request


@router.delete("/{request_id}", status_code=status.HTTP_204_NO_CONTENT)
def cancel_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    request = db.get(DonationRequest, request_id)

    if request is None:
        raise HTTPException(status_code=404, detail="Request not found.")

    if request.requester_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You can only cancel your own requests.",
        )

    if request.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Only pending requests can be cancelled.",
        )

    db.delete(request)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)