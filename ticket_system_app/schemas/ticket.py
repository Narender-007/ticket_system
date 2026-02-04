#  write the ticker schemas here
from pydantic import BaseModel

class TicketBase(BaseModel):
    title: str | None = None
    description: str | None = None
    status: str | None = "open"
    project: int | None = None
    service_type: int | None = None
    channel_type: int | None = None
    sub_channel: int | None = None
    priority: str | None = None
    userPhonenumber: str | None = None
    tickerAttachements: str | None = None

    
class TicketCreate(TicketBase):
    title: str | None = None
    description: str | None = None
    status: str | None = "open"
    project: int | None = None
    service_type: int | None = None
    channel_type: int | None = None
    sub_channel: int | None = None
    priority: str | None = None
    userPhonenumber: int | None = None
    tickerAttachements: str | None = None

    
    
class TicketUpdate(TicketBase):
    pass

class Ticket(TicketBase):
    id: int
    created_at: str
    updated_at: str | None = None

    class Config:
        from_attributes = True

class ProjectBase(BaseModel):
    name: str
    description: str | None = None
    status: str | None = "Active"
    created_by: str | None = None
    updated_by: str | None = None
    
class ProjectCreate(ProjectBase):
    name: str
    description: str | None = None
    status: str | None = "Active"

    
class ProjectUpdate(ProjectBase):
    name: str
    description: str | None = None
    status: str | None = "Active"
    created_by: str | None = None
    updated_by: str | None = None
    
class CategoryBase(BaseModel):
    name: str
    description: str | None = None
    category_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class CategoryCreate(CategoryBase):
    name: str
    description: str | None = None
    category_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class CategoryUpdate(CategoryBase):
    name: str   
    description: str | None = None
    category_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class SubCategoryBase(BaseModel):
    name: str
    description: str | None = None
    sub_category_owner: str | None = None
    category_id: int | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class SubCategoryCreate(SubCategoryBase):
    name: str
    description: str | None = None
    sub_category_owner: str | None = None
    category_id: int | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class SubCategoryUpdate(SubCategoryBase):
    name: str
    description: str | None = None
    sub_category_owner: str | None = None
    category_id: int | None = None
    status: str | None = "Active"
    type: str | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class ServiceTypeBase(BaseModel):
    name: str
    description: str | None = None
    servicetype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    project_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class ServiceTypeCreate(ServiceTypeBase):
    name: str
    description: str | None = None
    servicetype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    project_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class ServiceTypeUpdate(ServiceTypeBase):
    name: str
    description: str | None = None
    servicetype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    project_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class ChannelTypeBase(BaseModel):
    name: str
    description: str | None = None
    channel_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    service_type_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class ChannelTypeCreate(ChannelTypeBase):
    name: str
    description: str | None = None
    channel_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    service_type_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class ChannelTypeUpdate(ChannelTypeBase):
    name: str
    description: str | None = None
    channel_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    service_type_id: int | None = None
    created_by: str | None = None
    updated_by: str | None = None
    
class SubChannelBase(BaseModel):
    name: str
    description: str | None = None
    sub_channeltype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    channel_type_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class SubChannelCreate(SubChannelBase):
    name: str
    description: str | None = None
    sub_channeltype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    channel_type_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class SubChannelUpdate(SubChannelBase):
    name: str
    description: str | None = None
    sub_channeltype_owner: str | None = None
    status: str | None = "Active"
    type: str | None = None
    channel_type_id: int
    created_by: str | None = None
    updated_by: str | None = None
    
class Project(ProjectBase):
    id: int
    created_at: str
    updated_at: str | None = None

    class Config:
        from_attributes = True
class Category(CategoryBase):
    id: int
    created_at: str
    updated_at: str | None = None

    class Config:
        from_attributes = True

    
