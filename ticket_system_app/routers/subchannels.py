from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required

subchannel_router = APIRouter(dependencies=[Depends(login_required)])

# write sub channel router here
from models import SubChannel
from schemas.ticket import SubChannelCreate, SubChannelUpdate
@subchannel_router.post("/")
def create_new_sub_channel(sub_channel: SubChannelCreate, db: Session = Depends(get_db)):
    print("Creating new sub channel:", sub_channel)
    db_sub_channel = SubChannel(
        name=sub_channel.name,
        description="sub_channel.description",
        channel_type_id=int(sub_channel.channel_type_id),
        status="active"
    )
    db.add(db_sub_channel)
    db.commit()
    db.refresh(db_sub_channel)
    return db_sub_channel

@subchannel_router.get("/{sub_channel_id}")
def read_sub_channel(sub_channel_id: int, db: Session = Depends(get_db)):
    db_sub_channel = db.query(SubChannel).filter(SubChannel.id == sub_channel_id).first()
    if db_sub_channel is None:
        raise HTTPException(status_code=404, detail="SubChannel not found")
    return db_sub_channel
@subchannel_router.get("/projects/{sub_channel_id}")
def read_sub_channel(sub_channel_id: int, db: Session = Depends(get_db)):
    db_sub_channel = db.query(SubChannel).filter(SubChannel.id == sub_channel_id).all()
    if db_sub_channel is None:
        raise HTTPException(status_code=404, detail="SubChannel not found")
    return db_sub_channel

@subchannel_router.get("/")
def read_all_sub_channels( db: Session = Depends(get_db)):
    db_sub_channel = db.query(SubChannel).all()
    if db_sub_channel is None:
        raise HTTPException(status_code=404, detail="SubChannel not found")
    return db_sub_channel

@subchannel_router.put("/{sub_channel_id}")
def update_existing_sub_channel(sub_channel_id: int, sub_channel: SubChannelUpdate, db: Session = Depends(get_db)):
    db_sub_channel = db.query(SubChannel).filter(SubChannel.id == sub_channel_id).first()
    if db_sub_channel is None:
        raise HTTPException(status_code=404, detail="SubChannel not found")
    db_sub_channel.name = sub_channel.name
    db_sub_channel.description = sub_channel.description
    db_sub_channel.channel_type_id = sub_channel.channel_type_id
    db_sub_channel.status = "active"
    db.commit()
    db.refresh(db_sub_channel)
    return db_sub_channel

@subchannel_router.delete("/{sub_channel_id}")
def delete_existing_sub_channel(sub_channel_id: int, db: Session = Depends(get_db)):
    db_sub_channel = db.query(SubChannel).filter(SubChannel.id == sub_channel_id).first()
    if db_sub_channel is None:
        raise HTTPException(status_code=404, detail="SubChannel not found")
    db_sub_channel.status = "inactive"
    db.commit()
    db.refresh(db_sub_channel)
    return db_sub_channel

