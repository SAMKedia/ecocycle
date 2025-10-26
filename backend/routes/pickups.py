"""Pickup Request Routes"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from models.user import User, UserRole
from models.pickup import PickupRequest, PickupStatus
from models.reward import RewardTransaction, TransactionType
from schemas.pickup import (
    PickupCreate,
    PickupUpdate,
    PickupResponse,
    PickupListResponse,
    PickupAccept,
    PickupRecyclerUpdate,
)
from auth import get_current_user, get_recycler_user

router = APIRouter(prefix="/api/pickups", tags=["Pickups"])


# Points calculation logic
CATEGORY_POINTS = {
    "phone": 150,
    "laptop": 200,
    "computer": 250,
    "tablet": 120,
    "battery": 50,
    "charger": 30,
    "cable": 20,
    "appliance": 180,
    "tv": 220,
    "monitor": 150,
    "printer": 180,
    "mixed": 100,
    "other": 80,
}

CO2_FACTOR = 0.34  # kg CO2 saved per kg e-waste


@router.post("", response_model=PickupResponse, status_code=status.HTTP_201_CREATED)
def create_pickup(
    pickup_data: PickupCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new pickup request"""
    # Calculate estimated points
    base_points = CATEGORY_POINTS.get(pickup_data.category.value, 100)
    estimated_points = base_points * pickup_data.quantity
    
    # Calculate estimated CO2 savings
    estimated_co2 = pickup_data.estimated_weight_kg * CO2_FACTOR if pickup_data.estimated_weight_kg > 0 else 0
    
    # Create pickup request
    new_pickup = PickupRequest(
        user_id=current_user.id,
        category=pickup_data.category,
        description=pickup_data.description,
        estimated_weight_kg=pickup_data.estimated_weight_kg,
        quantity=pickup_data.quantity,
        address=pickup_data.address,
        city=pickup_data.city,
        state=pickup_data.state,
        pincode=pickup_data.pincode,
        latitude=pickup_data.latitude,
        longitude=pickup_data.longitude,
        preferred_date=pickup_data.preferred_date,
        image_url=pickup_data.image_url,
        user_notes=pickup_data.user_notes,
        points_earned=estimated_points,
        co2_saved=estimated_co2,
        status=PickupStatus.PENDING,
    )
    
    db.add(new_pickup)
    db.commit()
    db.refresh(new_pickup)
    
    return new_pickup


@router.get("/my-pickups", response_model=List[PickupResponse])
def get_my_pickups(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    status_filter: Optional[PickupStatus] = Query(None),
    skip: int = 0,
    limit: int = 100
):
    """Get current user's pickup requests"""
    query = db.query(PickupRequest).filter(PickupRequest.user_id == current_user.id)
    
    if status_filter:
        query = query.filter(PickupRequest.status == status_filter)
    
    pickups = query.order_by(PickupRequest.created_at.desc()).offset(skip).limit(limit).all()
    return pickups


@router.get("/available", response_model=List[PickupResponse])
def get_available_pickups(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_recycler_user),
    city: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 100
):
    """Get available pickups for recyclers"""
    query = db.query(PickupRequest).filter(
        PickupRequest.status == PickupStatus.PENDING
    )
    
    if city:
        query = query.filter(PickupRequest.city.ilike(f"%{city}%"))
    
    pickups = query.order_by(PickupRequest.created_at.desc()).offset(skip).limit(limit).all()
    return pickups


@router.get("/{pickup_id}", response_model=PickupResponse)
def get_pickup(
    pickup_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific pickup request"""
    pickup = db.query(PickupRequest).filter(PickupRequest.id == pickup_id).first()
    
    if not pickup:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pickup not found"
        )
    
    # Check authorization: user owns it, recycler assigned to it, or admin
    if (pickup.user_id != current_user.id and 
        pickup.recycler_id != current_user.id and 
        current_user.role != UserRole.ADMIN):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this pickup"
        )
    
    return pickup


@router.put("/{pickup_id}", response_model=PickupResponse)
def update_pickup(
    pickup_id: int,
    pickup_update: PickupUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a pickup request (user can update their own)"""
    pickup = db.query(PickupRequest).filter(PickupRequest.id == pickup_id).first()
    
    if not pickup:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pickup not found"
        )
    
    # Only the user who created it can update
    if pickup.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this pickup"
        )
    
    # Update fields
    update_data = pickup_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(pickup, field, value)
    
    db.commit()
    db.refresh(pickup)
    
    return pickup


@router.post("/{pickup_id}/accept", response_model=PickupResponse)
def accept_pickup(
    pickup_id: int,
    accept_data: PickupAccept,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_recycler_user)
):
    """Recycler accepts a pickup request"""
    pickup = db.query(PickupRequest).filter(PickupRequest.id == pickup_id).first()
    
    if not pickup:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pickup not found"
        )
    
    if pickup.status != PickupStatus.PENDING:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Pickup is already {pickup.status.value}"
        )
    
    # Assign recycler and update status
    pickup.recycler_id = current_user.id
    pickup.status = PickupStatus.ACCEPTED
    pickup.scheduled_date = accept_data.scheduled_date
    pickup.recycler_notes = accept_data.recycler_notes
    
    db.commit()
    db.refresh(pickup)
    
    return pickup


@router.put("/{pickup_id}/status", response_model=PickupResponse)
def update_pickup_status(
    pickup_id: int,
    status_update: PickupRecyclerUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_recycler_user)
):
    """Recycler updates pickup status and details"""
    pickup = db.query(PickupRequest).filter(PickupRequest.id == pickup_id).first()
    
    if not pickup:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pickup not found"
        )
    
    # Only assigned recycler can update
    if pickup.recycler_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this pickup"
        )
    
    # Update fields
    update_data = status_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(pickup, field, value)
    
    # If completed, award points and update user stats
    if status_update.status == PickupStatus.COMPLETED and pickup.status != PickupStatus.COMPLETED:
        user = db.query(User).filter(User.id == pickup.user_id).first()
        
        # Award points
        user.reward_points += pickup.points_earned
        user.total_recycled_kg += pickup.actual_weight_kg or pickup.estimated_weight_kg
        user.co2_saved_kg += int(pickup.co2_saved)
        
        # Create transaction record
        transaction = RewardTransaction(
            user_id=user.id,
            transaction_type=TransactionType.EARNED,
            points=pickup.points_earned,
            description=f"Recycled {pickup.category.value} - Pickup #{pickup.id}",
            pickup_request_id=pickup.id
        )
        db.add(transaction)
    
    db.commit()
    db.refresh(pickup)
    
    return pickup


@router.delete("/{pickup_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_pickup(
    pickup_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete/Cancel a pickup request"""
    pickup = db.query(PickupRequest).filter(PickupRequest.id == pickup_id).first()
    
    if not pickup:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Pickup not found"
        )
    
    # Only the user who created it can delete
    if pickup.user_id != current_user.id and current_user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this pickup"
        )
    
    # Instead of deleting, mark as cancelled
    pickup.status = PickupStatus.CANCELLED
    db.commit()
    
    return None

