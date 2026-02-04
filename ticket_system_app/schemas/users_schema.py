from pydantic import BaseModel
from typing import Optional
class UserBase(BaseModel):
    username: str
    firstname: str
    lastname: str
    mobile_number: str
    emergency_contact_number: Optional[str] = None
    reporting_manager: Optional[str] = None
    hod_reporting: Optional[str] = None
    hod_email: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    address: Optional[str] = None
    house_number: Optional[str] = None
    street: Optional[str] = None
    city:  Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    pincode: Optional[str] = None
    mandal: Optional[str] = None
    village: Optional[str] = None
    email: str
    full_name: Optional[str] = None
    is_active: Optional[bool] = True
    is_superuser: Optional[bool] = False
    
class UserBase(BaseModel):
    username: str
    firstname: str
    lastname: str
    mobile_number: str
    emergency_contact_number: Optional[str] = None
    reporting_manager: Optional[str] = None
    hod_reporting: Optional[str] = None
    hod_email: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    address: Optional[str] = None
    house_number: Optional[str] = None
    street: Optional[str] = None
    city:  Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    pincode: Optional[str] = None
    mandal: Optional[str] = None
    village: Optional[str] = None
    email: str
    full_name: Optional[str] = None
    is_active: Optional[bool] = True
    is_superuser: Optional[bool] = False
    
class UserCreate(UserBase):
    password: str
    
    
class UserUpdate(UserBase):
    username: str
    firstname: str
    lastname: str
    mobile_number: str
    emergency_contact_number: Optional[str] = None
    reporting_manager: Optional[str] = None
    hod_reporting: Optional[str] = None
    hod_email: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    address: Optional[str] = None
    house_number: Optional[str] = None
    street: Optional[str] = None
    city:  Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    pincode: Optional[str] = None
    mandal: Optional[str] = None
    village: Optional[str] = None
    email: str
    full_name: Optional[str] = None
    is_active: Optional[bool] = True
    is_superuser: Optional[bool] = False
    
class UserInDBBase(UserBase):
    id: int
    class Config:
        from_attributes = True
class User(UserInDBBase):
    pass

class TokenData(BaseModel):
    username: Optional[str] = None
    
    
class ChangePassword(BaseModel):
    currentPassword: int | None = None
    confirmPassword: int | None = None
