"""Rewards Routes"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
import secrets
from database import get_db
from models.user import User
from models.reward import RewardVoucher, UserVoucher, RewardTransaction, TransactionType
from schemas.reward import (
    VoucherResponse,
    VoucherRedeem,
    UserVoucherResponse,
    RewardTransactionResponse,
    PointsSummary,
)
from auth import get_current_user

router = APIRouter(prefix="/api/rewards", tags=["Rewards"])


@router.get("/vouchers", response_model=List[VoucherResponse])
def get_available_vouchers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all available reward vouchers"""
    vouchers = db.query(RewardVoucher).filter(
        RewardVoucher.is_active == True
    ).all()
    
    return vouchers


@router.get("/vouchers/{voucher_id}", response_model=VoucherResponse)
def get_voucher(
    voucher_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific voucher"""
    voucher = db.query(RewardVoucher).filter(RewardVoucher.id == voucher_id).first()
    
    if not voucher:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Voucher not found"
        )
    
    return voucher


@router.post("/vouchers/{voucher_id}/redeem", response_model=UserVoucherResponse)
def redeem_voucher(
    voucher_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Redeem a voucher with points"""
    voucher = db.query(RewardVoucher).filter(RewardVoucher.id == voucher_id).first()
    
    if not voucher or not voucher.is_active:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Voucher not available"
        )
    
    # Check if user has enough points
    if current_user.reward_points < voucher.points_required:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Insufficient points. Required: {voucher.points_required}, Available: {current_user.reward_points}"
        )
    
    # Check stock
    if voucher.stock_quantity is not None and voucher.stock_quantity <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Voucher out of stock"
        )
    
    # Generate unique voucher code
    voucher_code = f"{voucher.brand.upper()[:3]}-{secrets.token_hex(6).upper()}"
    
    # Calculate expiry date
    expires_at = datetime.utcnow() + timedelta(days=voucher.validity_days)
    
    # Create user voucher
    user_voucher = UserVoucher(
        user_id=current_user.id,
        voucher_id=voucher.id,
        voucher_code=voucher_code,
        expires_at=expires_at
    )
    
    # Deduct points from user
    current_user.reward_points -= voucher.points_required
    
    # Create transaction record
    transaction = RewardTransaction(
        user_id=current_user.id,
        transaction_type=TransactionType.REDEEMED,
        points=-voucher.points_required,
        description=f"Redeemed {voucher.name}",
        voucher_id=voucher.id
    )
    
    # Update voucher stock
    if voucher.stock_quantity is not None:
        voucher.stock_quantity -= 1
    
    db.add(user_voucher)
    db.add(transaction)
    db.commit()
    db.refresh(user_voucher)
    
    # Load voucher details
    user_voucher.voucher = voucher
    
    return user_voucher


@router.get("/my-vouchers", response_model=List[UserVoucherResponse])
def get_my_vouchers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get user's redeemed vouchers"""
    user_vouchers = db.query(UserVoucher).filter(
        UserVoucher.user_id == current_user.id
    ).order_by(UserVoucher.redeemed_at.desc()).all()
    
    # Load voucher details
    for uv in user_vouchers:
        uv.voucher = db.query(RewardVoucher).filter(RewardVoucher.id == uv.voucher_id).first()
    
    return user_vouchers


@router.get("/transactions", response_model=List[RewardTransactionResponse])
def get_transactions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    skip: int = 0,
    limit: int = 50
):
    """Get user's reward transaction history"""
    transactions = db.query(RewardTransaction).filter(
        RewardTransaction.user_id == current_user.id
    ).order_by(RewardTransaction.created_at.desc()).offset(skip).limit(limit).all()
    
    return transactions


@router.get("/points-summary", response_model=PointsSummary)
def get_points_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get user's points summary"""
    # Get total earned and redeemed
    earned_transactions = db.query(RewardTransaction).filter(
        RewardTransaction.user_id == current_user.id,
        RewardTransaction.transaction_type == TransactionType.EARNED
    ).all()
    
    redeemed_transactions = db.query(RewardTransaction).filter(
        RewardTransaction.user_id == current_user.id,
        RewardTransaction.transaction_type == TransactionType.REDEEMED
    ).all()
    
    total_earned = sum(t.points for t in earned_transactions)
    total_redeemed = abs(sum(t.points for t in redeemed_transactions))
    
    # Get recent transactions
    recent_transactions = db.query(RewardTransaction).filter(
        RewardTransaction.user_id == current_user.id
    ).order_by(RewardTransaction.created_at.desc()).limit(10).all()
    
    return PointsSummary(
        total_points=current_user.reward_points,
        points_earned_lifetime=total_earned,
        points_redeemed_lifetime=total_redeemed,
        recent_transactions=recent_transactions
    )


@router.get("/my-points")
def get_my_points(current_user: User = Depends(get_current_user)):
    """Get current user's point balance"""
    return {
        "points": current_user.reward_points,
        "total_recycled_kg": current_user.total_recycled_kg,
        "co2_saved_kg": current_user.co2_saved_kg
    }

