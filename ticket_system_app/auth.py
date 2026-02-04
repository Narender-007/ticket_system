# write users authentication here
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from db import get_db
from models import User
from schemas.users_schema import TokenData
import hashlib
from fastapi import Request
from routers.users_crud import hash_password
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")
print("oauth2_schemeoauth2_scheme",Depends(oauth2_scheme))

secret_key = "effec91561eecf406480a5403e20810d"

# Secret key to encode and decode JWT tokens
# write here login and authentication functions with create jwt token and verify jwt token
def user_login(db: Session, username: str, password: str) -> User | None:
    user = db.query(User).filter(User.email == username).first()
    hashed_password = hash_password(password)
    if user and user.hashed_password == hashed_password:
        # create jwt token here with exipre datetime
        token_data = {
            "sub": user.email,
        }  
        token = jwt.encode(token_data, secret_key, algorithm="HS256")
        
        return token
    return None

def user_logout():
    # write logout function here

    return {"msg": "User logged out successfully"}


def login_required(
    request: Request,
    db: Session = Depends(get_db)
):
    try:
        
        tokenstring = request.headers.get("Authorization")
        print("Depends(oauth2_scheme)",tokenstring)
        token = tokenstring.split("Bearer ")[1]
        print("Depends(oauth2_scheme)Depends(oauth2_scheme)Depends(oauth2_scheme)",token)
        # token is already clean (no "Bearer ")
        payload = jwt.decode(token, secret_key, algorithms=["HS256"])

        username: str = payload.get("sub")
        if not username:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )

        user = db.query(User).filter(User.email == username).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found"
            )

        # ✅ store user for later use
        request.state.user = user.id
        return user

    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token"
        )

