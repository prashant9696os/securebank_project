from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.loan import Loan
from app.schemas.loan import LoanCreate, LoanResponse
from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/loans",
    tags=["Loans"]
)


# =========================
# CREATE LOAN REQUEST
# =========================

@router.post(
    "/",
    response_model=LoanResponse
)
def create_loan_request(
    loan_data: LoanCreate,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    if loan_data.amount <= 0:
        raise HTTPException(
            status_code=400,
            detail="Loan amount must be greater than 0"
        )

    if loan_data.tenure <= 0:
        raise HTTPException(
            status_code=400,
            detail="Loan tenure must be greater than 0"
        )

    new_loan = Loan(
        customer_id=current_customer.id,
        loan_type=loan_data.loan_type,
        amount=loan_data.amount,
        tenure=loan_data.tenure,
        status="Pending"
    )

    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)

    return new_loan


# =========================
# GET MY LOAN REQUESTS
# =========================

@router.get(
    "/",
    response_model=list[LoanResponse]
)
def get_my_loans(
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    loans = (
        db.query(Loan)
        .filter(
            Loan.customer_id == current_customer.id
        )
        .order_by(Loan.id.desc())
        .all()
    )

    return loans