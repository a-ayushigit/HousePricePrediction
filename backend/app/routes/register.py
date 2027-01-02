from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.schemas.user import User
from app.models import Users
from app.database import get_db, Base, engine
from pwdlib import PasswordHash
from sqlalchemy import or_

router = APIRouter(prefix='/auth/register', tags=['registration'])
Base.metadata.create_all(bind=engine)

password_hash = PasswordHash.recommended()

def hash_password(plain_password:str)->str:
    return password_hash.hash(plain_password)



@router.post("")
def register(user:User, db:Session = Depends(get_db)):
    print(user)
    existing_user = db.query(Users).filter(
        or_(
            Users.email == user.email,
            Users.username == user.username
        )
    ).first()
    if existing_user:
        if existing_user.email == user.email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email is already registered"

            )
        if existing_user.username == user.username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username is already registered"
            )
    hashed_password = hash_password(user.password)
    user_input = Users(
        username = user.username,
        email = user.email,
        password_hash=hashed_password,
        fullname=user.fullname
    )
    db.add(user_input)
    db.commit()
    db.refresh(user_input)
    return {"message":"Valid User payload", "username":user.username}

