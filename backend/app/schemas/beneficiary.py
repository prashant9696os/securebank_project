from pydantic import BaseModel, ConfigDict


class BeneficiaryCreate(BaseModel):
    beneficiary_name: str
    account_number: str
    bank_name: str
    ifsc_code: str


class BeneficiaryResponse(BaseModel):
    id: int
    customer_id: int
    beneficiary_name: str
    account_number: str
    bank_name: str
    ifsc_code: str
    status: str

    model_config = ConfigDict(from_attributes=True)