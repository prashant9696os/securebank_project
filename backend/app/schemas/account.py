from pydantic import BaseModel
from typing import Optional


class AccountCreate(BaseModel):
    account_type: str = "Savings"


class AccountResponse(BaseModel):
    id: int
    customer_id: int
    account_number: str
    account_type: str
    balance: float
    status: str

    class Config:
        from_attributes = True