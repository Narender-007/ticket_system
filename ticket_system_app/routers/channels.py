from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required

channel_router = APIRouter(dependencies=[Depends(login_required)])

# write channel type router here
from models import ChannelType
from schemas.ticket import ChannelTypeCreate, ChannelTypeUpdate
@channel_router.post("/")
def create_new_channel_type(channel_type: ChannelTypeCreate, db: Session = Depends(get_db)):
    print("Creating new channel type:", channel_type)
    db_channel_type = ChannelType(
        name=channel_type.name,
        description=channel_type.description,
        channel_owner=channel_type.channel_owner,
        service_type_id=channel_type.service_type_id,
    )
    db.add(db_channel_type)
    db.commit()
    db.refresh(db_channel_type)
    return db_channel_type

@channel_router.get("/{channel_type_id}")
def read_channel_type(channel_type_id: int, db: Session = Depends(get_db)):
    db_channel_type = db.query(ChannelType).filter(ChannelType.id == channel_type_id).first()
    if db_channel_type is None:
        raise HTTPException(status_code=404, detail="ChannelType not found")
    return db_channel_type

@channel_router.get("/")
def read_all_channel_type(db: Session = Depends(get_db)):
    db_channel_type = db.query(ChannelType).all()
    if db_channel_type is None:
        raise HTTPException(status_code=404, detail="ChannelType not found")
    print("db_data", db_channel_type)
    return db_channel_type

@channel_router.put("/{channel_type_id}")
def update_existing_channel_type(channel_type_id: int, channel_type: ChannelTypeUpdate, db: Session = Depends(get_db)):
    print("Updating channel type:", channel_type_id, channel_type)
    db_channel_type = db.query(ChannelType).filter(ChannelType.id == channel_type_id).first()
    if db_channel_type is None:
        raise HTTPException(status_code=404, detail="ChannelType not found")
    db_channel_type.name = channel_type.name
    db_channel_type.channel_owner = channel_type.channel_owner
    db_channel_type.status = "active"
    db.commit()
    db.refresh(db_channel_type)
    return db_channel_type

@channel_router.delete("/{channel_type_id}")
def delete_existing_channel_type(channel_type_id: int, db: Session = Depends(get_db)):
    db_channel_type = db.query(ChannelType).filter(ChannelType.id == channel_type_id).first()
    if db_channel_type is None:
        raise HTTPException(status_code=404, detail="ChannelType not found")
    db_channel_type.status = "inactive"
    db.commit()
    db.refresh(db_channel_type)
    db_channel_type = db.query(ChannelType).all()
    return db_channel_type