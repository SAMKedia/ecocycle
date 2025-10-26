"""Admin Schemas"""
from pydantic import BaseModel
from typing import Dict, List, Optional
from datetime import datetime


class DashboardStats(BaseModel):
    total_users: int
    total_recyclers: int
    total_pickups: int
    total_weight_kg: float
    total_co2_saved_kg: float
    active_pickups: int
    completed_pickups: int
    total_rewards_redeemed: int


class EWasteTrend(BaseModel):
    date: str
    category: str
    count: int
    weight_kg: float


class UserListItem(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    role: str
    is_active: bool
    reward_points: int
    total_recycled_kg: int
    created_at: datetime

    class Config:
        from_attributes = True


class PickupAnalytics(BaseModel):
    total_pickups: int
    by_status: Dict[str, int]
    by_category: Dict[str, int]
    average_weight_kg: float
    total_points_awarded: int

