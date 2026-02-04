#write here crud operations for users
from sqlalchemy.orm import Session
from models import User
from schemas.users_schema import UserCreate, UserUpdate
import hashlib

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_user(db: Session, user: UserCreate) -> User:
    hashed_password = hash_password(user.password)
    db_user = User(
        username=user.username,
        firstname=user.firstname,
        lastname=user.lastname,
        mobile_number=user.mobile_number,
        emergency_contact_number=user.emergency_contact_number,
        reporting_manager=user.reporting_manager,
        hod_reporting=user.hod_reporting,
        hod_email=user.hod_email,
        department=user.department,
        designation=user.designation,
        address=user.address,
        house_number=user.house_number,
        street=user.street,
        city=user.city,
        state=user.state,
        district=user.district,
        pincode=user.pincode,
        mandal=user.mandal,
        village=user.village,
        email=user.email,
        full_name=user.full_name,
        is_active=user.is_active,
        is_superuser=user.is_superuser,
        password = user.password,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user(db: Session, user_id: int) -> User | None:
    return db.query(User).filter(User.id == user_id).first()

def get_user_name(db: Session, user_id: str) -> User | None:
    return db.query(User).filter(User.username == user_id).first()

def get_users(db: Session, skip: int = 0, limit: int = 100) -> list[User]:
    return db.query(User).offset(skip).limit(limit).all()
def update_user(db: Session, user_id: int, user: UserUpdate) -> User:
    db_user = db.query(User).filter(User.id == user_id).first()
    if db_user:
        db_user.username = user.username
        db_user.firstname = user.firstname
        db_user.lastname = user.lastname
        db_user.mobile_number = user.mobile_number
        db_user.emergency_contact_number = user.emergency_contact_number
        db_user.reporting_manager = user.reporting_manager
        db_user.hod_reporting = user.hod_reporting
        db_user.hod_email = user.hod_email
        db_user.department = user.department
        db_user.designation = user.designation
        db_user.address = user.address
        db_user.house_number = user.house_number
        db_user.street = user.street
        db_user.city = user.city
        db_user.state = user.state
        db_user.district = user.district
        db_user.pincode = user.pincode
        db_user.mandal = user.mandal
        db_user.village = user.village
        db_user.email = user.email
        db_user.full_name = user.full_name
        db_user.is_active = user.is_active
        db_user.is_superuser = user.is_superuser
        db.commit()
        db.refresh(db_user)
    return db_user
def delete_user(db: Session, user_id: int) -> None:
    db_user = db.query(User).filter(User.id == user_id).first()
    if db_user:
        db.delete(db_user)
        db.commit()
    return  None