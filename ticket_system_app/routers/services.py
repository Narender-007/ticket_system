from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required

serviecs_router = APIRouter(dependencies=[Depends(login_required)])

# write service type router here
from models import ServiceType
from schemas.ticket import ServiceTypeCreate, ServiceTypeUpdate
@serviecs_router.post("/")
def create_new_service_type(service_type: ServiceTypeCreate, db: Session = Depends(get_db)):
    db_service_type = ServiceType(
        name=service_type.name,
        description=service_type.description,
        project_id=service_type.project_id
    )
    db.add(db_service_type)
    db.commit()
    db.refresh(db_service_type)
    return db_service_type

@serviecs_router.get("/{service_type_id}")
def read_service_type(service_type_id: int, db: Session = Depends(get_db)):
    db_service_type = db.query(ServiceType).filter(ServiceType.id == service_type_id).first()
    if db_service_type is None:
        raise HTTPException(status_code=404, detail="ServiceType not found")
    return db_service_type

@serviecs_router.get("/projects/{service_type_id}")
def read_service_type(service_type_id: int, db: Session = Depends(get_db)):
    
    db_service_type = db.query(ServiceType).filter(ServiceType.project_id == service_type_id).all()
    if db_service_type is None:
        raise HTTPException(status_code=404, detail="ServiceType not found")
    print("service_types", db_service_type)
    return db_service_type

@serviecs_router.get("/")
def read_all_service_types(db: Session = Depends(get_db)):
    db_service_type = db.query(ServiceType).all()
    if db_service_type is None:
        raise HTTPException(status_code=404, detail="ServiceType not found")
    return db_service_type

@serviecs_router.put("/{service_type_id}")
def update_existing_service_type(service_type_id: int, service_type: ServiceTypeUpdate, db: Session = Depends(get_db)):
    db_service_type = db.query(ServiceType).filter(ServiceType.id == service_type_id).first()
    if db_service_type is None:
        raise HTTPException(status_code=404, detail="ServiceType not found")
    db_service_type.name = service_type.name
    db_service_type.description = service_type.description
    db_service_type.project_id = service_type.project_id
    db.commit()
    db.refresh(db_service_type)
    return db_service_type

@serviecs_router.delete("/{service_type_id}")
def delete_existing_service_type(service_type_id: int, db: Session = Depends(get_db)):
    db_service_type = db.query(ServiceType).filter(ServiceType.id == service_type_id).first()
    if db_service_type is None:
        raise HTTPException(status_code=404, detail="ServiceType not found")
    db.delete(db_service_type)
    db.commit()
    return JSONResponse(content={"detail": "ServiceType deleted"})