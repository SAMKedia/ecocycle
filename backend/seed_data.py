"""Seed Database with Test Data"""
from datetime import datetime, timedelta
from database import SessionLocal
from models.user import User, UserRole
from models.pickup import PickupRequest, PickupStatus, EWasteCategory
from models.reward import RewardVoucher, VoucherCategory, RewardTransaction, TransactionType
from models.recycler import RecyclerProfile
from auth import get_password_hash


def clear_database(db):
    """Clear all data from database"""
    print("Clearing database...")
    db.query(RewardTransaction).delete()
    db.query(PickupRequest).delete()
    db.query(RecyclerProfile).delete()
    db.query(RewardVoucher).delete()
    db.query(User).delete()
    db.commit()
    print("✓ Database cleared")


def seed_users(db):
    """Create test users"""
    print("\nSeeding users...")
    
    users = [
        User(
            email="user1@example.com",
            hashed_password=get_password_hash("password123"),
            full_name="Arjun Kumar",
            phone="+91 9876543210",
            role=UserRole.USER,
            is_active=True,
            is_verified=True,
            reward_points=1245,
            total_recycled_kg=124,
            co2_saved_kg=42
        ),
        User(
            email="user2@example.com",
            hashed_password=get_password_hash("password123"),
            full_name="Priya Sharma",
            phone="+91 9876543211",
            role=UserRole.USER,
            is_active=True,
            is_verified=True,
            reward_points=890,
            total_recycled_kg=78,
            co2_saved_kg=26
        ),
        User(
            email="recycler1@example.com",
            hashed_password=get_password_hash("password123"),
            full_name="Green Recyclers Pvt Ltd",
            phone="+91 9876543212",
            role=UserRole.RECYCLER,
            is_active=True,
            is_verified=True,
            reward_points=0
        ),
        User(
            email="recycler2@example.com",
            hashed_password=get_password_hash("password123"),
            full_name="EcoWaste Solutions",
            phone="+91 9876543213",
            role=UserRole.RECYCLER,
            is_active=True,
            is_verified=True,
            reward_points=0
        ),
        User(
            email="admin@ecocycle.com",
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            phone="+91 9876543214",
            role=UserRole.ADMIN,
            is_active=True,
            is_verified=True,
            reward_points=0
        ),
    ]
    
    for user in users:
        db.add(user)
    
    db.commit()
    print(f"✓ Created {len(users)} users")
    
    return users


def seed_recycler_profiles(db, users):
    """Create recycler profiles"""
    print("\nSeeding recycler profiles...")
    
    recyclers = [u for u in users if u.role == UserRole.RECYCLER]
    
    profiles = [
        RecyclerProfile(
            user_id=recyclers[0].id,
            company_name="Green Recyclers Pvt Ltd",
            license_number="GR-2024-001",
            is_verified=True,
            business_phone="+91 9876543212",
            business_email="contact@greenrecyclers.com",
            website="https://greenrecyclers.com",
            address="123 Green Street",
            city="Mumbai",
            state="Maharashtra",
            pincode="400001",
            service_radius_km=50,
            service_cities='["Mumbai", "Navi Mumbai", "Thane"]',
            accepted_categories='["phone", "laptop", "computer", "tablet", "battery"]',
            max_capacity_kg=2000,
            total_pickups=145,
            total_weight_collected_kg=3420.5,
            rating=4.8,
            total_reviews=87,
            is_active=True,
            is_accepting_pickups=True
        ),
        RecyclerProfile(
            user_id=recyclers[1].id,
            company_name="EcoWaste Solutions",
            license_number="EW-2024-002",
            is_verified=True,
            business_phone="+91 9876543213",
            business_email="info@ecowaste.com",
            address="456 Eco Lane",
            city="Delhi",
            state="Delhi",
            pincode="110001",
            service_radius_km=75,
            service_cities='["Delhi", "Noida", "Gurgaon", "Faridabad"]',
            accepted_categories='["appliance", "tv", "monitor", "printer", "mixed"]',
            max_capacity_kg=3000,
            total_pickups=203,
            total_weight_collected_kg=5678.2,
            rating=4.9,
            total_reviews=124,
            is_active=True,
            is_accepting_pickups=True
        ),
    ]
    
    for profile in profiles:
        db.add(profile)
    
    db.commit()
    print(f"✓ Created {len(profiles)} recycler profiles")


def seed_vouchers(db):
    """Create reward vouchers"""
    print("\nSeeding vouchers...")
    
    vouchers = [
        RewardVoucher(
            name="Amazon Voucher - ₹500",
            description="Shop anything on Amazon",
            brand="Amazon",
            category=VoucherCategory.SHOPPING,
            points_required=500,
            value_inr=500,
            icon="🛒",
            is_active=True,
            stock_quantity=100,
            terms_conditions="Valid for 1 year. Non-refundable.",
            validity_days=365
        ),
        RewardVoucher(
            name="Flipkart Voucher - ₹500",
            description="Shop electronics, fashion & more",
            brand="Flipkart",
            category=VoucherCategory.SHOPPING,
            points_required=500,
            value_inr=500,
            icon="🛍️",
            is_active=True,
            stock_quantity=100,
            validity_days=365
        ),
        RewardVoucher(
            name="Swiggy Voucher - ₹200",
            description="Order food from your favorite restaurants",
            brand="Swiggy",
            category=VoucherCategory.FOOD,
            points_required=200,
            value_inr=200,
            icon="🍔",
            is_active=True,
            stock_quantity=150,
            validity_days=180
        ),
        RewardVoucher(
            name="BookMyShow Voucher - ₹300",
            description="Book movie tickets",
            brand="BookMyShow",
            category=VoucherCategory.ENTERTAINMENT,
            points_required=300,
            value_inr=300,
            icon="🎬",
            is_active=True,
            stock_quantity=80,
            validity_days=180
        ),
        RewardVoucher(
            name="Zomato Voucher - ₹250",
            description="Dine out or order food",
            brand="Zomato",
            category=VoucherCategory.FOOD,
            points_required=250,
            value_inr=250,
            icon="🍕",
            is_active=True,
            stock_quantity=120,
            validity_days=180
        ),
        RewardVoucher(
            name="Myntra Voucher - ₹1000",
            description="Fashion & lifestyle shopping",
            brand="Myntra",
            category=VoucherCategory.SHOPPING,
            points_required=1000,
            value_inr=1000,
            icon="👗",
            is_active=True,
            stock_quantity=50,
            validity_days=365
        ),
    ]
    
    for voucher in vouchers:
        db.add(voucher)
    
    db.commit()
    print(f"✓ Created {len(vouchers)} vouchers")


def seed_pickups(db, users):
    """Create test pickup requests"""
    print("\nSeeding pickup requests...")
    
    regular_users = [u for u in users if u.role == UserRole.USER]
    recyclers = [u for u in users if u.role == UserRole.RECYCLER]
    
    pickups = [
        # Pending pickup
        PickupRequest(
            user_id=regular_users[0].id,
            category=EWasteCategory.LAPTOP,
            description="Old Dell Laptop",
            estimated_weight_kg=2.5,
            quantity=1,
            address="456 Tech Street, Andheri",
            city="Mumbai",
            state="Maharashtra",
            pincode="400053",
            latitude=19.1136,
            longitude=72.8697,
            preferred_date=datetime.utcnow() + timedelta(days=2),
            status=PickupStatus.PENDING,
            points_earned=200,
            co2_saved=0.85,
            user_notes="Laptop is in working condition"
        ),
        # Accepted pickup
        PickupRequest(
            user_id=regular_users[0].id,
            recycler_id=recyclers[0].id,
            category=EWasteCategory.PHONE,
            description="Old iPhone 7",
            estimated_weight_kg=0.3,
            quantity=1,
            address="456 Tech Street, Andheri",
            city="Mumbai",
            state="Maharashtra",
            pincode="400053",
            latitude=19.1136,
            longitude=72.8697,
            preferred_date=datetime.utcnow() + timedelta(days=1),
            scheduled_date=datetime.utcnow() + timedelta(days=1, hours=10),
            status=PickupStatus.ACCEPTED,
            points_earned=150,
            co2_saved=0.10,
            user_notes="Screen is broken"
        ),
        # Completed pickups
        PickupRequest(
            user_id=regular_users[0].id,
            recycler_id=recyclers[0].id,
            category=EWasteCategory.BATTERY,
            description="Old phone batteries",
            estimated_weight_kg=0.5,
            actual_weight_kg=0.6,
            quantity=3,
            address="456 Tech Street, Andheri",
            city="Mumbai",
            state="Maharashtra",
            pincode="400053",
            scheduled_date=datetime.utcnow() - timedelta(days=5),
            completed_date=datetime.utcnow() - timedelta(days=5),
            status=PickupStatus.COMPLETED,
            points_earned=150,
            co2_saved=0.20
        ),
        PickupRequest(
            user_id=regular_users[1].id,
            recycler_id=recyclers[1].id,
            category=EWasteCategory.COMPUTER,
            description="Old desktop PC",
            estimated_weight_kg=8.0,
            actual_weight_kg=7.5,
            quantity=1,
            address="789 Green Avenue, Connaught Place",
            city="Delhi",
            state="Delhi",
            pincode="110001",
            scheduled_date=datetime.utcnow() - timedelta(days=10),
            completed_date=datetime.utcnow() - timedelta(days=10),
            status=PickupStatus.COMPLETED,
            points_earned=250,
            co2_saved=2.55
        ),
    ]
    
    for pickup in pickups:
        db.add(pickup)
    
    db.commit()
    print(f"✓ Created {len(pickups)} pickup requests")


def seed_transactions(db, users):
    """Create reward transactions"""
    print("\nSeeding transactions...")
    
    regular_users = [u for u in users if u.role == UserRole.USER]
    
    transactions = [
        RewardTransaction(
            user_id=regular_users[0].id,
            transaction_type=TransactionType.EARNED,
            points=150,
            description="Recycled phone - Pickup #3"
        ),
        RewardTransaction(
            user_id=regular_users[0].id,
            transaction_type=TransactionType.REDEEMED,
            points=-500,
            description="Redeemed Amazon Voucher"
        ),
        RewardTransaction(
            user_id=regular_users[1].id,
            transaction_type=TransactionType.EARNED,
            points=250,
            description="Recycled computer - Pickup #4"
        ),
    ]
    
    for transaction in transactions:
        db.add(transaction)
    
    db.commit()
    print(f"✓ Created {len(transactions)} transactions")


def main():
    """Main seed function"""
    print("=" * 60)
    print("🌱 EcoCycle Database Seeding")
    print("=" * 60)
    
    db = SessionLocal()
    
    try:
        # Clear existing data
        clear_database(db)
        
        # Seed data
        users = seed_users(db)
        seed_recycler_profiles(db, users)
        seed_vouchers(db)
        seed_pickups(db, users)
        seed_transactions(db, users)
        
        print("\n" + "=" * 60)
        print("✅ Database seeding completed successfully!")
        print("=" * 60)
        print("\n📝 Test Credentials:")
        print("-" * 60)
        print("👤 User 1:")
        print("   Email: user1@example.com")
        print("   Password: password123")
        print("   Points: 1245")
        print("\n♻️ Recycler 1:")
        print("   Email: recycler1@example.com")
        print("   Password: password123")
        print("\n👨‍💼 Admin:")
        print("   Email: admin@ecocycle.com")
        print("   Password: admin123")
        print("=" * 60)
        
    except Exception as e:
        print(f"\n❌ Error seeding database: {e}")
        db.rollback()
        raise
    
    finally:
        db.close()


if __name__ == "__main__":
    main()

