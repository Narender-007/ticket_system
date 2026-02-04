from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ProjectName
from schemas.ticket import ProjectCreate, ProjectUpdate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from fastapi.responses import JSONResponse
from auth import login_required


subcategory_router = APIRouter(dependencies=[Depends(login_required)])

# write sub category router here
from models import SubCategory
from schemas.ticket import SubCategoryCreate, SubCategoryUpdate
@subcategory_router.post("/")
def create_new_sub_category(sub_category: SubCategoryCreate, db: Session = Depends(get_db)):
    db_sub_category = SubCategory(
        name=sub_category.name,
        description=sub_category.description,
        category_id = sub_category.category_id,
    )
    db.add(db_sub_category)
    db.commit()
    db.refresh(db_sub_category)
    return db_sub_category

@subcategory_router.get("/{sub_category_id}")
def read_sub_category(sub_category_id: int, db: Session = Depends(get_db)):
    db_sub_category = db.query(SubCategory).filter(SubCategory.id == sub_category_id).first()
    if db_sub_category is None:
        raise HTTPException(status_code=404, detail="SubCategory not found")
    return db_sub_category


@subcategory_router.get("/")
def read_all_sub_categories( db: Session = Depends(get_db)):
    db_sub_category = db.query(SubCategory).all()
    if db_sub_category is None:
        raise HTTPException(status_code=404, detail="SubCategory not found")
    return db_sub_category

@subcategory_router.put("/{sub_category_id}")
def update_existing_sub_category(sub_category_id: int, sub_category: SubCategoryUpdate, db: Session = Depends(get_db)):
    db_sub_category = db.query(SubCategory).filter(SubCategory.id == sub_category_id).first()
    if db_sub_category is None:
        raise HTTPException(status_code=404, detail="SubCategory not found")
    db_sub_category.name = sub_category.name
    db_sub_category.description = sub_category.description
    db_sub_category.sub_category_owner = sub_category.sub_category_owner
    db_sub_category.status = "active"
    db.commit()
    db.refresh(db_sub_category)
    return db_sub_category

@subcategory_router.delete("/{sub_category_id}")
def delete_existing_sub_category(sub_category_id: int, db: Session = Depends(get_db)):
    db_sub_category = db.query(SubCategory).filter(SubCategory.id == sub_category_id).first()
    if db_sub_category is None:
        raise HTTPException(status_code=404, detail="SubCategory not found")
    db_sub_category.status = 'inactive'
    
    # db.delete(db_sub_category)
    db.commit()
    db.refresh(db_sub_category)
    return db_sub_category