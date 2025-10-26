"""Reward Models"""
from sqlalchemy import Column, Integer, String, DateTime, Enum as SQLEnum, ForeignKey, Boolean, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base
import enum


class TransactionType(str, enum.Enum):
    EARNED = "earned"
    REDEEMED = "redeemed"
    BONUS = "bonus"
    REFUND = "refund"


class VoucherCategory(str, enum.Enum):
    SHOPPING = "shopping"
    FOOD = "food"
    ENTERTAINMENT = "entertainment"
    TRAVEL = "travel"
    GENERAL = "general"


class RewardTransaction(Base):
    __tablename__ = "reward_transactions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    transaction_type = Column(SQLEnum(TransactionType), nullable=False)
    points = Column(Integer, nullable=False)
    description = Column(String, nullable=False)
    
    # Related entities
    pickup_request_id = Column(Integer, ForeignKey("pickup_requests.id"), nullable=True)
    voucher_id = Column(Integer, ForeignKey("reward_vouchers.id"), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    user = relationship("User", back_populates="reward_transactions")
    pickup_request = relationship("PickupRequest")
    voucher = relationship("RewardVoucher")

    def __repr__(self):
        return f"<RewardTransaction(id={self.id}, type={self.transaction_type}, points={self.points})>"


class RewardVoucher(Base):
    __tablename__ = "reward_vouchers"

    id = Column(Integer, primary_key=True, index=True)
    
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    brand = Column(String, nullable=False)
    category = Column(SQLEnum(VoucherCategory), default=VoucherCategory.GENERAL)
    
    points_required = Column(Integer, nullable=False)
    value_inr = Column(Integer, nullable=False)
    
    icon = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    
    is_active = Column(Boolean, default=True)
    stock_quantity = Column(Integer, nullable=True)
    
    terms_conditions = Column(Text, nullable=True)
    validity_days = Column(Integer, default=365)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<RewardVoucher(id={self.id}, name={self.name}, points={self.points_required})>"


class UserVoucher(Base):
    """Redeemed vouchers by users"""
    __tablename__ = "user_vouchers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    voucher_id = Column(Integer, ForeignKey("reward_vouchers.id"), nullable=False)
    
    voucher_code = Column(String, unique=True, nullable=False)
    is_used = Column(Boolean, default=False)
    used_at = Column(DateTime(timezone=True), nullable=True)
    expires_at = Column(DateTime(timezone=True), nullable=False)
    
    redeemed_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    user = relationship("User")
    voucher = relationship("RewardVoucher")

    def __repr__(self):
        return f"<UserVoucher(id={self.id}, code={self.voucher_code}, used={self.is_used})>"

