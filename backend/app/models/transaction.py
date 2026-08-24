from sqlalchemy import Column, Integer, Float, String, ForeignKey, DateTime
from datetime import datetime

from app.database.connection import Base


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)

    sender_account_id = Column(
        Integer,
        ForeignKey("accounts.id"),
        nullable=True
    )

    receiver_account_id = Column(
        Integer,
        ForeignKey("accounts.id"),
        nullable=True
    )

    amount = Column(
        Float,
        nullable=False
    )

    transaction_type = Column(
        String(50),
        default="Fund Transfer",
        nullable=False
    )

    status = Column(
        String(20),
        default="Success",
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )