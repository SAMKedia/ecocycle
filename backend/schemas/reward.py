"""Reward Schemas"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from models.reward import TransactionType, VoucherCategory


class RewardTransactionResponse(BaseModel):
    id: int
    user_id: int
    transaction_type: TransactionType
    points: int
    description: str
    pickup_request_id: Optional[int]
    voucher_id: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True


class VoucherResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    brand: str
    category: VoucherCategory
    points_required: int
    value_inr: int
    icon: Optional[str]
    image_url: Optional[str]
    is_active: bool
    stock_quantity: Optional[int]
    terms_conditions: Optional[str]
    validity_days: int

    class Config:
        from_attributes = True


class VoucherRedeem(BaseModel):
    voucher_id: int


class UserVoucherResponse(BaseModel):
    id: int
    user_id: int
    voucher_id: int
    voucher_code: str
    is_used: bool
    used_at: Optional[datetime]
    expires_at: datetime
    redeemed_at: datetime
    voucher: Optional[VoucherResponse]

    class Config:
        from_attributes = True


class PointsSummary(BaseModel):
    total_points: int
    points_earned_lifetime: int
    points_redeemed_lifetime: int
    recent_transactions: list[RewardTransactionResponse]

