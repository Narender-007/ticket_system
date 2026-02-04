# write the database table models here
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from db import Base

class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="open")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    # project column name is project_id foreign key to ProjectName
    project = Column(Integer, nullable=True)
    # ServiceType column name is service_type_id foreign key to ServiceType
    service_type = Column(Integer, nullable=True)
    # ChannelType column name is channel_type_id foreign key to ChannelType
    channel_type = Column(Integer, nullable=True)
    # SubChannel column name is sub_channel_id foreign key to SubChannel
    sub_channel = Column(Integer, nullable=True)
    priority = Column(String(50), default="medium")
    userPhonenumber = Column(String(20), nullable=True)
    tickerAttachements = Column(Text, nullable=True)
    ticketNumber = Column(String(100), nullable=True)
    assigned_to = Column(String(100), nullable=True)
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
    
    
    

#  main model class names should start with uppercase letter Ticket
# ProjectNames: Name, Description, Status,created_at,updated_at,created_by,updated_by,
# ServiceTypes: Name, Description,Status,Type,created_at,updated_at,created_by,updated_by,project is foreign key
# ChannelstTypes: Name, Description,Status,Type,created_at,updated_at,created_by,updated_by,ServiceType is foreign key
# SubChannels: Name, Description,Status,Type,created_at,updated_at,created_by,updated_by,ChannelstTypes is foreign key
# Categorys: Name, Description,Status,Type,created_at,updated_at,created_by,updated_by
# SubCategorys: Name, Description,Status,Type,created_at,updated_at,created_by,updated_by,Categorys is foreign key
class ProjectName(Base):
    __tablename__ = "project_names"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="active")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
class ServiceType(Base):
    __tablename__ = "service_types"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="active")
    type = Column(String(100), nullable=True)
    project_id = Column(Integer, nullable=False)  # Foreign key to ProjectName
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
    
class ChannelType(Base):
    __tablename__ = "channel_types"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    channel_owner = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="active")
    type = Column(String(100), nullable=True)
    service_type_id = Column(Integer, nullable=False)  # Foreign key to ServiceType
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
    
class SubChannel(Base):
    __tablename__ = "sub_channels"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    subchannel_owner = Column(String(255), nullable=True)
    status = Column(String(50), default="active")
    type = Column(String(100), nullable=True)
    channel_type_id = Column(Integer, nullable=False)  # Foreign key to ChannelType
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    category_owner = Column(String(255), nullable=True)
    status = Column(String(50), default="active")
    type = Column(String(100), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
    
class SubCategory(Base):
    __tablename__ = "sub_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    sub_category_owner = Column(String(255), nullable=True)
    status = Column(String(50), default="active")
    type = Column(String(100), nullable=True)
    category_id = Column(Integer, nullable=False)  # Foreign key to Category
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    created_by = Column(String(100), nullable=True)
    updated_by = Column(String(100), nullable=True)
    
# Note: Foreign key relationships are indicated by integer fields.
# write the user table model
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False)
    firstname = Column(String(100), nullable=False)
    lastname = Column(String(100), nullable=False)
    mobile_number = Column(String(20), nullable=False)
    emergency_contact_number = Column(String(20), nullable=True)
    reporting_manager = Column(String(100), nullable=True)
    hod_reporting = Column(String(100), nullable=True)
    hod_email = Column(String(100), nullable=True)
    department = Column(String(100), nullable=True)
    designation = Column(String(100), nullable=True)
    address = Column(Text, nullable=True)
    house_number = Column(String(50), nullable=True)
    street = Column(String(100), nullable=True)
    city = Column(String(100), nullable=True)
    state = Column(String(100), nullable=True)
    district = Column(String(100), nullable=True)
    pincode = Column(String(20), nullable=True)
    mandal = Column(String(100), nullable=True)
    village = Column(String(100), nullable=True)
    email = Column(String(100), unique=True, nullable=False)
    full_name = Column(String(200), nullable=True)
    is_active = Column(Integer, default=1)  # 1 for True, 0 for False
    is_superuser = Column(Integer, default=0)  # 1 for True, 0 for False
    password = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    
    

    
