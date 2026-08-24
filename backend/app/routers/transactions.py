from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database.connection import get_db
from app.models.transaction import Transaction
from app.models.account import Account
from app.schemas.transaction import TransactionResponse
from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/transactions",
    tags=["Transactions"]
)


# =====================================================
# GET TRANSACTION HISTORY
# =====================================================

@router.get("/", response_model=list[TransactionResponse])
def get_transactions(
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    # -------------------------------------------------
    # GET CURRENT CUSTOMER ACCOUNT
    # -------------------------------------------------

    account = (
        db.query(Account)
        .filter(
            Account.customer_id == current_customer.id
        )
        .first()
    )

    if not account:
        return []

    # -------------------------------------------------
    # GET ALL TRANSACTIONS
    # WHERE ACCOUNT IS SENDER OR RECEIVER
    # -------------------------------------------------

    transactions = (
        db.query(Transaction)
        .filter(
            or_(
                Transaction.sender_account_id == account.id,
                Transaction.receiver_account_id == account.id
            )
        )
        .order_by(
            Transaction.created_at.desc()
        )
        .all()
    )

    return transactions