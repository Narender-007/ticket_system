from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required


category_router = APIRouter(dependencies=[Depends(login_required)])

# write category router here
from models import Category
from schemas.ticket import CategoryCreate, CategoryUpdate
@category_router.post("/")
def create_new_category(category: CategoryCreate, db: Session = Depends(get_db)):
    db_category = Category(
        name=category.name,
        description=category.description,
        category_owner=category.category_owner
    )
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

@category_router.get("/{category_id}")
def read_category(category_id: int, db: Session = Depends(get_db)):
    db_category = db.query(Category).filter(Category.id == category_id).first()
    if db_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return db_category

@category_router.get("/")
def read_all_categories( db: Session = Depends(get_db)):
    db_category = db.query(Category).all()
    if db_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return db_category

@category_router.put("/{category_id}")
def update_existing_category(category_id: int, category: CategoryUpdate, db: Session = Depends(get_db)):
    db_category = db.query(Category).filter(Category.id == category_id).first()
    if db_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    db_category.name = category.name
    db_category.description = category.description
    db_category.category_owner = category.category_owner
    db_category.status = "active"
    db.commit()
    db.refresh(db_category)
    return db_category

@category_router.delete("/{category_id}")
def delete_existing_category(category_id: int, db: Session = Depends(get_db)):
    db_category = db.query(Category).filter(Category.id == category_id).first()
    if db_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    db_category.status = 'inactive'
    db.commit()
    db.refresh(db_category)
    
    return db_category




