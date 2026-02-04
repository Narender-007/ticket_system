from fastapi import APIRouter, HTTPException
from typing import List
from models import User
from schemas.users_schema import UserCreate, UserUpdate,ChangePassword
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from routers.users_crud import create_user, get_user, get_users, update_user, delete_user
from fastapi.responses import JSONResponse
from fastapi import Request
from routers.users_crud import hash_password

# how to add login required dependency to all routes in this router


user_router = APIRouter()

@user_router.post("/")
def create_new_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = create_user(db=db, user=user)
    return db_user

@user_router.get("/{user_id}")
def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = get_user(db=db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@user_router.get("/")
def read_users( db: Session = Depends(get_db)):
    db_user = get_users(db=db)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@user_router.put("/{user_id}")
def update_existing_user(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
    db_user = get_user(db=db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    updated_user = update_user(db=db, user_id=user_id, user=user)
    return updated_user

@user_router.delete("/{user_id}")
def delete_existing_user(user_id: int, db: Session = Depends(get_db)):
    db_user = get_user(db=db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    delete_user(db=db, user_id=user_id)
    return JSONResponse(content={"detail": "User deleted"})

@user_router.post("/update-password/{user_id}")
def change_password( request:Request ,user_id: int,changepasword: ChangePassword, db: Session = Depends(get_db)):
    print("request.state.user",request.state.user)
    db_user = get_user(db=db, user_id=request.state.user)
    
    if db_user.password == changepasword.currentPassword:
        hashed_password = hash_password(changepasword.confirmPassword)
        db_user.password = changepasword.confirmPassword
        db_user.password = hashed_password
        db_user.commit()
        db_user.refresh()
        return JSONResponse(content={"detail": "Password changed successfully"})
    else:
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    