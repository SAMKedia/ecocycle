"""Recycler Schemas"""
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


class RecyclerProfileCreate(BaseModel):
    company_name: str
    license_number: str
    business_phone: Optional[str] = None
    business_email: Optional[EmailStr] = None
    website: Optional[str] = None
    address: str
    city: str
    state: str
    pincode: str
    service_radius_km: int = 50
    service_cities: Optional[List[str]] = None
    accepted_categories: Optional[List[str]] = None
    max_capacity_kg: int = 1000


class RecyclerProfileUpdate(BaseModel):
    company_name: Optional[str] = None
    business_phone: Optional[str] = None
    business_email: Optional[EmailStr] = None
    website: Optional[str] = None
    service_radius_km: Optional[int] = None
    is_accepting_pickups: Optional[bool] = None


class RecyclerProfileResponse(BaseModel):
    id: int
    user_id: int
    company_name: str
    license_number: str
    is_verified: bool
    business_phone: Optional[str]
    business_email: Optional[str]
    website: Optional[str]
    address: str
    city: str
    state: str
    pincode: str
    service_radius_km: int
    total_pickups: int
    total_weight_collected_kg: float
    rating: float
    total_reviews: int
    is_active: bool
    is_accepting_pickups: bool
    created_at: datetime

    class Config:
        from_attributes = True

