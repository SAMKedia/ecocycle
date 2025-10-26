"""Pydantic Schemas"""
from .user import (
    UserRegister,
    UserLogin,
    Token,
    TokenData,
    UserResponse,
    UserDetail,
    UserUpdate,
    UserImpact,
)
from .pickup import (
    PickupCreate,
    PickupUpdate,
    PickupRecyclerUpdate,
    PickupResponse,
    PickupListResponse,
    PickupAccept,
)
from .reward import (
    RewardTransactionResponse,
    VoucherResponse,
    VoucherRedeem,
    UserVoucherResponse,
    PointsSummary,
)
from .recycler import (
    RecyclerProfileCreate,
    RecyclerProfileUpdate,
    RecyclerProfileResponse,
)
from .admin import (
    DashboardStats,
    EWasteTrend,
    UserListItem,
    PickupAnalytics,
)

__all__ = [
    "UserRegister",
    "UserLogin",
    "Token",
    "TokenData",
    "UserResponse",
    "UserDetail",
    "UserUpdate",
    "UserImpact",
    "PickupCreate",
    "PickupUpdate",
    "PickupRecyclerUpdate",
    "PickupResponse",
    "PickupListResponse",
    "PickupAccept",
    "RewardTransactionResponse",
    "VoucherResponse",
    "VoucherRedeem",
    "UserVoucherResponse",
    "PointsSummary",
    "RecyclerProfileCreate",
    "RecyclerProfileUpdate",
    "RecyclerProfileResponse",
    "DashboardStats",
    "EWasteTrend",
    "UserListItem",
    "PickupAnalytics",
]
