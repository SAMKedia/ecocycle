"""API Routes"""
from .auth import router as auth_router
from .pickups import router as pickups_router
from .rewards import router as rewards_router
from .admin import router as admin_router

__all__ = ["auth_router", "pickups_router", "rewards_router", "admin_router"]
