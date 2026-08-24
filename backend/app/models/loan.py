from sqlalchemy import Column, Integer, Float, String, ForeignKey
from app.database.connection import Base


class Loan(Base):
    __tablename__ = "loans"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=False
    )

    loan_type = Column(
        String(50),
        nullable=False
    )

    amount = Column(
        Float,
        nullable=False
    )

    tenure = Column(
        Integer,
        nullable=False
    )

    status = Column(
        String(20),
        default="Pending",
        nullable=False
    )