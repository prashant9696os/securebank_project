from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# =====================================================
# FUND TRANSFER REQUEST
# =====================================================

class TransferCreate(BaseModel):
    receiver_account_number: str
    amount: float


# =====================================================
# TRANSACTION RESPONSE
# =====================================================

class TransactionResponse(BaseModel):
    id: int

    sender_account_id: Optional[int] = None
    receiver_account_id: Optional[int] = None

    amount: float
    transaction_type: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True