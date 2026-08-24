from pydantic import BaseModel


class LoanCreate(BaseModel):
    loan_type: str
    amount: float
    tenure: int


class LoanResponse(BaseModel):
    id: int
    customer_id: int
    loan_type: str
    amount: float
    tenure: int
    status: str

    class Config:
        from_attributes = True