from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import random

from app.database.connection import get_db
from app.models.account import Account
from app.models.transaction import Transaction
from app.schemas.account import AccountCreate, AccountResponse
from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/accounts",
    tags=["Accounts"]
)


# =====================================================
# CREATE ACCOUNT
# =====================================================

@router.post("/", response_model=AccountResponse)
def create_account(
    account_data: AccountCreate,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    existing_account = (
        db.query(Account)
        .filter(Account.customer_id == current_customer.id)
        .first()
    )

    if existing_account:
        raise HTTPException(
            status_code=400,
            detail="Customer already has an account"
        )

    account_number = f"SB{random.randint(10000000, 99999999)}"

    new_account = Account(
        customer_id=current_customer.id,
        account_number=account_number,
        account_type=account_data.account_type,
        balance=0.0,
        status="Active"
    )

    db.add(new_account)
    db.commit()
    db.refresh(new_account)

    return new_account


# =====================================================
# GET ACCOUNT
# =====================================================

@router.get("/", response_model=AccountResponse)
def get_account(
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    account = (
        db.query(Account)
        .filter(Account.customer_id == current_customer.id)
        .first()
    )

    if not account:
        raise HTTPException(
            status_code=404,
            detail="Account not found"
        )

    return account


# =====================================================
# ADD BALANCE / DEPOSIT MONEY
# =====================================================

@router.put("/deposit", response_model=AccountResponse)
def deposit_money(
    amount: float,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    # -------------------------------------------------
    # GET CUSTOMER ACCOUNT
    # -------------------------------------------------

    account = (
        db.query(Account)
        .filter(Account.customer_id == current_customer.id)
        .first()
    )

    if not account:
        raise HTTPException(
            status_code=404,
            detail="Account not found"
        )

    # -------------------------------------------------
    # VALIDATE DEPOSIT AMOUNT
    # -------------------------------------------------

    if amount <= 0:
        raise HTTPException(
            status_code=400,
            detail="Deposit amount must be greater than zero"
        )

    # -------------------------------------------------
    # UPDATE ACCOUNT BALANCE
    # -------------------------------------------------

    account.balance += amount

    # -------------------------------------------------
    # CREATE DEPOSIT TRANSACTION
    # -------------------------------------------------

    transaction = Transaction(
        sender_account_id=None,
        receiver_account_id=account.id,
        amount=amount,
        transaction_type="Deposit",
        status="Success"
    )

    db.add(transaction)

    # -------------------------------------------------
    # SAVE CHANGES
    # -------------------------------------------------

    db.commit()
    db.refresh(account)

    return account


# =====================================================
# WITHDRAW MONEY
# =====================================================

@router.put("/withdraw", response_model=AccountResponse)
def withdraw_money(
    amount: float,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):

    # -------------------------------------------------
    # GET CUSTOMER ACCOUNT
    # -------------------------------------------------

    account = (
        db.query(Account)
        .filter(Account.customer_id == current_customer.id)
        .first()
    )

    if not account:
        raise HTTPException(
            status_code=404,
            detail="Account not found"
        )

    # -------------------------------------------------
    # VALIDATE WITHDRAW AMOUNT
    # -------------------------------------------------

    if amount <= 0:
        raise HTTPException(
            status_code=400,
            detail="Withdrawal amount must be greater than zero"
        )

    # -------------------------------------------------
    # CHECK SUFFICIENT BALANCE
    # -------------------------------------------------

    if amount > account.balance:
        raise HTTPException(
            status_code=400,
            detail="Insufficient balance"
        )

    # -------------------------------------------------
    # UPDATE ACCOUNT BALANCE
    # -------------------------------------------------

    account.balance -= amount

    # -------------------------------------------------
    # CREATE WITHDRAWAL TRANSACTION
    # -------------------------------------------------

    transaction = Transaction(
        sender_account_id=account.id,
        receiver_account_id=None,
        amount=amount,
        transaction_type="Withdrawal",
        status="Success"
    )

    db.add(transaction)

    # -------------------------------------------------
    # SAVE CHANGES
    # -------------------------------------------------

    db.commit()
    db.refresh(account)

    return account