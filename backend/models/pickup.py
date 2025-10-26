"""Pickup Request Models"""
from sqlalchemy import Column, Integer, String, Float, DateTime, Enum as SQLEnum, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base
import enum


class PickupStatus(str, enum.Enum):
    PENDING = "pending"
    SCHEDULED = "scheduled"
    ACCEPTED = "accepted"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class EWasteCategory(str, enum.Enum):
    PHONE = "phone"
    LAPTOP = "laptop"
    COMPUTER = "computer"
    TABLET = "tablet"
    BATTERY = "battery"
    CHARGER = "charger"
    CABLE = "cable"
    APPLIANCE = "appliance"
    TV = "tv"
    MONITOR = "monitor"
    PRINTER = "printer"
    MIXED = "mixed"
    OTHER = "other"


class PickupRequest(Base):
    __tablename__ = "pickup_requests"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    recycler_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    # Pickup Details
    category = Column(SQLEnum(EWasteCategory), nullable=False)
    description = Column(Text, nullable=True)
    estimated_weight_kg = Column(Float, default=0)
    actual_weight_kg = Column(Float, nullable=True)
    quantity = Column(Integer, default=1)
    
    # Address
    address = Column(String, nullable=False)
    city = Column(String, nullable=False)
    state = Column(String, nullable=False)
    pincode = Column(String, nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    # Scheduling
    preferred_date = Column(DateTime(timezone=True), nullable=True)
    scheduled_date = Column(DateTime(timezone=True), nullable=True)
    completed_date = Column(DateTime(timezone=True), nullable=True)
    
    # Status & Rewards
    status = Column(SQLEnum(PickupStatus), default=PickupStatus.PENDING, nullable=False)
    points_earned = Column(Integer, default=0)
    co2_saved = Column(Float, default=0)
    
    # Images
    image_url = Column(String, nullable=True)
    ai_classification = Column(String, nullable=True)
    ai_confidence = Column(Float, nullable=True)
    
    # Notes
    user_notes = Column(Text, nullable=True)
    recycler_notes = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="pickup_requests", foreign_keys=[user_id])
    recycler = relationship("User", foreign_keys=[recycler_id])

    def __repr__(self):
        return f"<PickupRequest(id={self.id}, category={self.category}, status={self.status})>"

