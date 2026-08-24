from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.beneficiary import Beneficiary
from app.schemas.beneficiary import BeneficiaryCreate, BeneficiaryResponse
from app.dependencies import get_current_customer


router = APIRouter(
    prefix="/beneficiaries",
    tags=["Beneficiaries"]
)


# =====================================================
# CREATE BENEFICIARY
# =====================================================

@router.post("/", response_model=BeneficiaryResponse)
def create_beneficiary(
    beneficiary_data: BeneficiaryCreate,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    # Check only ACTIVE beneficiary
    existing_beneficiary = db.query(Beneficiary).filter(
        Beneficiary.customer_id == current_customer.id,
        Beneficiary.account_number == beneficiary_data.account_number,
        Beneficiary.status == "Active"
    ).first()

    if existing_beneficiary:
        raise HTTPException(
            status_code=400,
            detail="Beneficiary already exists"
        )

    beneficiary = Beneficiary(
        customer_id=current_customer.id,
        beneficiary_name=beneficiary_data.beneficiary_name,
        account_number=beneficiary_data.account_number,
        bank_name=beneficiary_data.bank_name,
        ifsc_code=beneficiary_data.ifsc_code,
        status="Active"
    )

    db.add(beneficiary)
    db.commit()
    db.refresh(beneficiary)

    return beneficiary


# =====================================================
# GET ALL ACTIVE BENEFICIARIES
# =====================================================

@router.get("/", response_model=list[BeneficiaryResponse])
def get_beneficiaries(
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    beneficiaries = db.query(Beneficiary).filter(
        Beneficiary.customer_id == current_customer.id,
        Beneficiary.status == "Active"
    ).all()

    return beneficiaries


# =====================================================
# DELETE BENEFICIARY - SOFT DELETE
# =====================================================

@router.delete("/{beneficiary_id}")
def delete_beneficiary(
    beneficiary_id: int,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    beneficiary = db.query(Beneficiary).filter(
        Beneficiary.id == beneficiary_id,
        Beneficiary.customer_id == current_customer.id,
        Beneficiary.status == "Active"
    ).first()

    if not beneficiary:
        raise HTTPException(
            status_code=404,
            detail="Active beneficiary not found"
        )

    # Soft delete
    beneficiary.status = "Deleted"

    db.commit()
    db.refresh(beneficiary)

    return {
        "message": "Beneficiary deleted successfully",
        "beneficiary_id": beneficiary.id,
        "status": beneficiary.status
    }


# =====================================================
# GET DELETED BENEFICIARIES
# =====================================================

@router.get("/deleted", response_model=list[BeneficiaryResponse])
def get_deleted_beneficiaries(
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    deleted_beneficiaries = db.query(Beneficiary).filter(
        Beneficiary.customer_id == current_customer.id,
        Beneficiary.status == "Deleted"
    ).all()

    return deleted_beneficiaries


# =====================================================
# RESTORE BENEFICIARY
# =====================================================

@router.put("/{beneficiary_id}/restore", response_model=BeneficiaryResponse)
def restore_beneficiary(
    beneficiary_id: int,
    db: Session = Depends(get_db),
    current_customer=Depends(get_current_customer)
):
    beneficiary = db.query(Beneficiary).filter(
        Beneficiary.id == beneficiary_id,
        Beneficiary.customer_id == current_customer.id,
        Beneficiary.status == "Deleted"
    ).first()

    if not beneficiary:
        raise HTTPException(
            status_code=404,
            detail="Deleted beneficiary not found"
        )

    # Restore beneficiary
    beneficiary.status = "Active"

    db.commit()
    db.refresh(beneficiary)

    return beneficiary