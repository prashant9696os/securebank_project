from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.customer import Customer

from app.schemas.customer import (
    CustomerCreate,
    CustomerResponse,
    CustomerLogin,
    CustomerUpdate,
    TokenResponse
)

from app.utils.security import (
    hash_password,
    verify_password,
    create_access_token
)

from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)


# =====================================================
# REGISTER CUSTOMER
# =====================================================

@router.post(
    "/register",
    response_model=CustomerResponse
)
def register_customer(
    customer: CustomerCreate,
    db: Session = Depends(get_db)
):

    existing_customer = db.query(Customer).filter(
        Customer.email == customer.email
    ).first()

    if existing_customer:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    hashed_password = hash_password(
        customer.password
    )

    new_customer = Customer(
        name=customer.name,
        email=customer.email,
        password=hashed_password,
        phone=customer.phone
    )

    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)

    return new_customer


# =====================================================
# CUSTOMER LOGIN
# =====================================================

@router.post(
    "/login",
    response_model=TokenResponse
)
def login_customer(
    customer: CustomerLogin,
    db: Session = Depends(get_db)
):

    existing_customer = db.query(Customer).filter(
        Customer.email == customer.email
    ).first()

    if not existing_customer:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    password_valid = verify_password(
        customer.password,
        existing_customer.password
    )

    if not password_valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={
            "sub": str(existing_customer.id),
            "email": existing_customer.email
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# =====================================================
# GET CUSTOMER PROFILE
# =====================================================

@router.get(
    "/profile",
    response_model=CustomerResponse
)
def get_profile(
    current_customer: Customer = Depends(
        get_current_customer
    )
):

    return current_customer


# =====================================================
# UPDATE CUSTOMER PROFILE
# =====================================================

@router.put(
    "/profile",
    response_model=CustomerResponse
)
def update_profile(
    customer_data: CustomerUpdate,
    db: Session = Depends(get_db),
    current_customer: Customer = Depends(
        get_current_customer
    )
):

    current_customer.name = customer_data.name
    current_customer.phone = customer_data.phone

    db.commit()
    db.refresh(current_customer)

    return current_customer