"""Pickup Request Schemas"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from models.pickup import PickupStatus, EWasteCategory


class PickupCreate(BaseModel):
    category: EWasteCategory
    description: Optional[str] = None
    estimated_weight_kg: float = Field(default=0, ge=0)
    quantity: int = Field(default=1, ge=1)
    
    address: str
    city: str
    state: str
    pincode: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    
    preferred_date: Optional[datetime] = None
    image_url: Optional[str] = None
    user_notes: Optional[str] = None


class PickupUpdate(BaseModel):
    description: Optional[str] = None
    estimated_weight_kg: Optional[float] = Field(None, ge=0)
    quantity: Optional[int] = Field(None, ge=1)
    preferred_date: Optional[datetime] = None
    status: Optional[PickupStatus] = None
    user_notes: Optional[str] = None


class PickupRecyclerUpdate(BaseModel):
    """Updates that recyclers can make"""
    status: PickupStatus
    scheduled_date: Optional[datetime] = None
    actual_weight_kg: Optional[float] = Field(None, ge=0)
    recycler_notes: Optional[str] = None


class PickupResponse(BaseModel):
    id: int
    user_id: int
    recycler_id: Optional[int]
    
    category: EWasteCategory
    description: Optional[str]
    estimated_weight_kg: float
    actual_weight_kg: Optional[float]
    quantity: int
    
    address: str
    city: str
    state: str
    pincode: str
    latitude: Optional[float]
    longitude: Optional[float]
    
    preferred_date: Optional[datetime]
    scheduled_date: Optional[datetime]
    completed_date: Optional[datetime]
    
    status: PickupStatus
    points_earned: int
    co2_saved: float
    
    image_url: Optional[str]
    ai_classification: Optional[str]
    ai_confidence: Optional[float]
    
    user_notes: Optional[str]
    recycler_notes: Optional[str]
    
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True


class PickupListResponse(BaseModel):
    """Simplified pickup for list views"""
    id: int
    category: EWasteCategory
    status: PickupStatus
    city: str
    preferred_date: Optional[datetime]
    points_earned: int
    created_at: datetime

    class Config:
        from_attributes = True


class PickupAccept(BaseModel):
    """Recycler accepts a pickup"""
    scheduled_date: datetime
    recycler_notes: Optional[str] = None

