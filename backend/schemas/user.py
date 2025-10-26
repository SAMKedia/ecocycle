"""User Schemas"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
from models.user import UserRole


# Auth Schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=100)
    full_name: Optional[str] = None
    phone: Optional[str] = None
    role: UserRole = UserRole.USER


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: Optional[int] = None
    email: Optional[str] = None


# User Response Schemas
class UserBase(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    phone: Optional[str]
    role: UserRole
    is_active: bool
    is_verified: bool
    reward_points: int
    total_recycled_kg: int
    co2_saved_kg: int
    created_at: datetime

    class Config:
        from_attributes = True


class UserResponse(UserBase):
    """Public user information"""
    pass


class UserDetail(UserBase):
    """Detailed user information (includes more fields)"""
    updated_at: Optional[datetime]


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None


class UserImpact(BaseModel):
    """Environmental impact statistics"""
    total_recycled_kg: int
    co2_saved_kg: int
    items_recycled: int
    trees_equivalent: float
    energy_saved_kwh: float

