from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.account import Account
from app.models.transaction import Transaction
from app.schemas.transaction import TransferCreate, TransactionResponse
from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/transfers",
    tags=["Transfers"]
)


@router.post("/", response_model=TransactionResponse)
def transfer_funds(
    transfer_data: TransferCreate,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    # Find sender account
    sender_account = (
        db.query(Account)
        .filter(Account.customer_id == current_customer.id)
        .first()
    )

    if not sender_account:
        raise HTTPException(
            status_code=404,
            detail="Sender account not found"
        )

    # Check amount
    if transfer_data.amount <= 0:
        raise HTTPException(
            status_code=400,
            detail="Transfer amount must be greater than zero"
        )

    # Check sender balance
    if sender_account.balance < transfer_data.amount:
        raise HTTPException(
            status_code=400,
            detail="Insufficient balance"
        )

    # Find receiver account
    receiver_account = (
        db.query(Account)
        .filter(
            Account.account_number ==
            transfer_data.receiver_account_number
        )
        .first()
    )

    if not receiver_account:
        raise HTTPException(
            status_code=404,
            detail="Receiver account not found"
        )

    # Prevent transfer to same account
    if sender_account.id == receiver_account.id:
        raise HTTPException(
            status_code=400,
            detail="Cannot transfer money to the same account"
        )

    # Debit sender
    sender_account.balance -= transfer_data.amount

    # Credit receiver
    receiver_account.balance += transfer_data.amount

    # Create transaction record
    new_transaction = Transaction(
        sender_account_id=sender_account.id,
        receiver_account_id=receiver_account.id,
        amount=transfer_data.amount,
        transaction_type="Fund Transfer",
        status="Success"
    )

    db.add(new_transaction)
    db.commit()
    db.refresh(new_transaction)

    return new_transaction