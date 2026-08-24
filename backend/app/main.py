from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine

from app.routes.customer import router as customer_router

from app.routers.accounts import router as accounts_router
from app.routers.beneficiaries import router as beneficiaries_router
from app.routers.transfers import router as transfers_router
from app.routers.transactions import router as transactions_router
from app.routers.loan import router as loan_router

# Import models so SQLAlchemy knows all tables
from app.models.customer import Customer
from app.models.account import Account
from app.models.beneficiary import Beneficiary
from app.models.transaction import Transaction
from app.models.loan import Loan


# =====================================================
# CREATE DATABASE TABLES
# =====================================================

Base.metadata.create_all(bind=engine)


# =====================================================
# CREATE FASTAPI APPLICATION
# =====================================================

app = FastAPI(
    title="SecureBank Digital Banking Management System",
    description="Digital Banking Management System using FastAPI and React",
    version="1.0.0"
)


# =====================================================
# CORS CONFIGURATION
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================================
# CUSTOMER ROUTES
# =====================================================

app.include_router(customer_router)


# =====================================================
# ACCOUNT ROUTES
# =====================================================

app.include_router(accounts_router)


# =====================================================
# BENEFICIARY ROUTES
# =====================================================

app.include_router(beneficiaries_router)


# =====================================================
# FUND TRANSFER ROUTES
# =====================================================

app.include_router(transfers_router)


# =====================================================
# TRANSACTION ROUTES
# =====================================================

app.include_router(transactions_router)


# =====================================================
# LOAN ROUTES
# =====================================================

app.include_router(loan_router)


# =====================================================
# ROOT ENDPOINT
# =====================================================

@app.get("/")
def root():
    return {
        "message": "SecureBank API is running successfully",
        "version": "1.0.0"
    }