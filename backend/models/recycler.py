"""Recycler Profile Models"""
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class RecyclerProfile(Base):
    __tablename__ = "recycler_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    # Company Information
    company_name = Column(String, nullable=False)
    license_number = Column(String, unique=True, nullable=False)
    is_verified = Column(Boolean, default=False)
    
    # Contact
    business_phone = Column(String, nullable=True)
    business_email = Column(String, nullable=True)
    website = Column(String, nullable=True)
    
    # Address
    address = Column(String, nullable=False)
    city = Column(String, nullable=False)
    state = Column(String, nullable=False)
    pincode = Column(String, nullable=False)
    
    # Service Area
    service_radius_km = Column(Integer, default=50)
    service_cities = Column(Text, nullable=True)  # JSON list of cities
    
    # Capabilities
    accepted_categories = Column(Text, nullable=True)  # JSON list of categories
    max_capacity_kg = Column(Integer, default=1000)
    
    # Statistics
    total_pickups = Column(Integer, default=0)
    total_weight_collected_kg = Column(Float, default=0)
    rating = Column(Float, default=5.0)
    total_reviews = Column(Integer, default=0)
    
    # Availability
    is_active = Column(Boolean, default=True)
    is_accepting_pickups = Column(Boolean, default=True)
    
    # Documents
    certificate_url = Column(String, nullable=True)
    documents = Column(Text, nullable=True)  # JSON list of document URLs
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="recycler_profile")

    def __repr__(self):
        return f"<RecyclerProfile(id={self.id}, company={self.company_name})>"

