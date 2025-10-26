"""Admin Routes"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from database import get_db
from models.user import User
from models.pickup import PickupRequest, PickupStatus
from models.reward import RewardTransaction, TransactionType
from schemas.admin import DashboardStats, UserListItem, PickupAnalytics
from auth import get_admin_user

router = APIRouter(prefix="/api/admin", tags=["Admin"])


@router.get("/dashboard-stats", response_model=DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Get platform statistics for admin dashboard"""
    # Count users by role
    total_users = db.query(User).filter(User.role == "user").count()
    total_recyclers = db.query(User).filter(User.role == "recycler").count()
    
    # Pickup statistics
    total_pickups = db.query(PickupRequest).count()
    active_pickups = db.query(PickupRequest).filter(
        PickupRequest.status.in_([PickupStatus.PENDING, PickupStatus.ACCEPTED, PickupStatus.IN_PROGRESS])
    ).count()
    completed_pickups = db.query(PickupRequest).filter(
        PickupRequest.status == PickupStatus.COMPLETED
    ).count()
    
    # Environmental impact
    total_weight_result = db.query(
        func.sum(PickupRequest.actual_weight_kg)
    ).filter(PickupRequest.status == PickupStatus.COMPLETED).scalar()
    
    total_weight_kg = float(total_weight_result) if total_weight_result else 0.0
    
    total_co2_result = db.query(
        func.sum(PickupRequest.co2_saved)
    ).filter(PickupRequest.status == PickupStatus.COMPLETED).scalar()
    
    total_co2_saved_kg = float(total_co2_result) if total_co2_result else 0.0
    
    # Rewards redeemed
    total_rewards_redeemed = db.query(RewardTransaction).filter(
        RewardTransaction.transaction_type == TransactionType.REDEEMED
    ).count()
    
    return DashboardStats(
        total_users=total_users,
        total_recyclers=total_recyclers,
        total_pickups=total_pickups,
        total_weight_kg=total_weight_kg,
        total_co2_saved_kg=total_co2_saved_kg,
        active_pickups=active_pickups,
        completed_pickups=completed_pickups,
        total_rewards_redeemed=total_rewards_redeemed
    )


@router.get("/users", response_model=List[UserListItem])
def get_all_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user),
    skip: int = 0,
    limit: int = 100
):
    """Get all users (admin only)"""
    users = db.query(User).order_by(User.created_at.desc()).offset(skip).limit(limit).all()
    return users


@router.get("/users/{user_id}", response_model=UserListItem)
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Get a specific user (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user


@router.put("/users/{user_id}/activate")
def activate_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Activate a user account"""
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    user.is_active = True
    db.commit()
    
    return {"message": f"User {user.email} activated successfully"}


@router.put("/users/{user_id}/deactivate")
def deactivate_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Deactivate a user account"""
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Can't deactivate yourself
    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot deactivate your own account"
        )
    
    user.is_active = False
    db.commit()
    
    return {"message": f"User {user.email} deactivated successfully"}


@router.get("/pickup-analytics", response_model=PickupAnalytics)
def get_pickup_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Get pickup analytics"""
    total_pickups = db.query(PickupRequest).count()
    
    # By status
    status_counts = {}
    for status in PickupStatus:
        count = db.query(PickupRequest).filter(PickupRequest.status == status).count()
        status_counts[status.value] = count
    
    # By category
    from models.pickup import EWasteCategory
    category_counts = {}
    for category in EWasteCategory:
        count = db.query(PickupRequest).filter(PickupRequest.category == category).count()
        if count > 0:
            category_counts[category.value] = count
    
    # Average weight
    avg_weight_result = db.query(
        func.avg(PickupRequest.actual_weight_kg)
    ).filter(
        PickupRequest.status == PickupStatus.COMPLETED,
        PickupRequest.actual_weight_kg.isnot(None)
    ).scalar()
    
    average_weight_kg = float(avg_weight_result) if avg_weight_result else 0.0
    
    # Total points awarded
    total_points_result = db.query(
        func.sum(PickupRequest.points_earned)
    ).filter(PickupRequest.status == PickupStatus.COMPLETED).scalar()
    
    total_points_awarded = int(total_points_result) if total_points_result else 0
    
    return PickupAnalytics(
        total_pickups=total_pickups,
        by_status=status_counts,
        by_category=category_counts,
        average_weight_kg=average_weight_kg,
        total_points_awarded=total_points_awarded
    )


@router.get("/ewaste-trends")
def get_ewaste_trends(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user)
):
    """Get e-waste trends over time"""
    # Group pickups by date and category
    from sqlalchemy import cast, Date
    
    trends = db.query(
        cast(PickupRequest.created_at, Date).label("date"),
        PickupRequest.category,
        func.count(PickupRequest.id).label("count"),
        func.sum(PickupRequest.estimated_weight_kg).label("total_weight")
    ).filter(
        PickupRequest.status == PickupStatus.COMPLETED
    ).group_by(
        cast(PickupRequest.created_at, Date),
        PickupRequest.category
    ).order_by(
        cast(PickupRequest.created_at, Date).desc()
    ).limit(50).all()
    
    return [
        {
            "date": str(trend.date),
            "category": trend.category.value,
            "count": trend.count,
            "weight_kg": float(trend.total_weight) if trend.total_weight else 0
        }
        for trend in trends
    ]

