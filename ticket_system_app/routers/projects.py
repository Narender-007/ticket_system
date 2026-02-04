from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required


project_router = APIRouter(dependencies=[Depends(login_required)])


@project_router.post("/")
def create_new_project(project: ProjectCreate, db: Session = Depends(get_db)):
    db_project = ProjectName(
        name=project.name,
        description=project.description
    )
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@project_router.get("/{project_id}")
def read_project(project_id: int, db: Session = Depends(get_db)):
    db_project = db.query(ProjectName).filter(ProjectName.id == project_id).first()
    if db_project is None:
        raise HTTPException(status_code=404, detail="ProjectName not found")
    return db_project

@project_router.get("/")
def read_all_projects( db: Session = Depends(get_db)):
    db_project = db.query(ProjectName).all()
    if db_project is None:
        raise HTTPException(status_code=404, detail="ProjectName not found")
    return db_project

@project_router.put("/{project_id}")
def update_existing_project(project_id: int, project: ProjectUpdate, db: Session = Depends(get_db)):
    db_project = db.query(ProjectName).filter(ProjectName.id == project_id).first()
    if db_project is None:
        raise HTTPException(status_code=404, detail="ProjectName not found")
    db_project.name = project.name
    db_project.description = project.description
    db.commit()
    db.refresh(db_project)
    return db_project

@project_router.delete("/{project_id}")
def delete_existing_project(project_id: int, db: Session = Depends(get_db)):
    db_project = db.query(ProjectName).filter(ProjectName.id == project_id).first()
    if db_project is None:
        raise HTTPException(status_code=404, detail="ProjectName not found")
    db.delete(db_project)
    db.commit()
    return JSONResponse(content={"detail": "ProjectName deleted"})






