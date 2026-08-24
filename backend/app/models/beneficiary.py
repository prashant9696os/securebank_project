from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Beneficiary(Base):
    __tablename__ = "beneficiaries"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=False
    )

    beneficiary_name = Column(
        String(100),
        nullable=False
    )

    account_number = Column(
        String(20),
        nullable=False
    )

    bank_name = Column(
        String(100),
        nullable=False
    )

    ifsc_code = Column(
        String(20),
        nullable=False
    )

    status = Column(
        String(20),
        default="Active",
        nullable=False
    )