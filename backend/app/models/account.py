from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database.connection import Base


class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=False
    )

    account_number = Column(
        String(20),
        unique=True,
        nullable=False,
        index=True
    )

    account_type = Column(
        String(50),
        default="Savings",
        nullable=False
    )

    balance = Column(
        Float,
        default=0.0,
        nullable=False
    )

    status = Column(
        String(20),
        default="Active",
        nullable=False
    )