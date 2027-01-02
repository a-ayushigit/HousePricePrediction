from fastapi import APIRouter,  Cookie, Depends, HTTPException, Response, status
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from app.database import get_db, Base, engine
import os 
import jwt
from jwt import InvalidTokenError
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.models import Users

from app.schemas.token import TokenResponse
from app.routes.register import password_hash
from typing import Annotated
from app.security import set_refresh_cookie, clear_refresh_cookie

load_dotenv()
router = APIRouter(prefix='/auth',tags=['authentication'])
Base.metadata.create_all(bind=engine)

ACCESS_MINUTES=float(os.getenv("ACCESS_MINUTES","30"))
REFRESH_DAYS=float(os.getenv("REFRESH_DAYS","7"))
SECRET_KEY=os.getenv("SECRET_KEY")
ALGORITHM=os.getenv("ALGORITHM")


def build_token(subject:str, expires_delta:timedelta, token_type:str)->str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub":subject,
        "iat":now,
        "exp":now + expires_delta,
        "type":token_type
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(token:str, expected_type:str)->str:
    try:
        payload = jwt.decode(token, SECRET_KEY, ALGORITHMS=ALGORITHM)
        subject:str | None = payload.get("sub")
        token_type: str | None = payload.get("type")

        if subject is None or token_type != expected_type:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token credentials",
            )
        return subject

    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
             status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate token",
        )


def create_access_token(subject:str)->str:
    return build_token(subject, timedelta(minutes=ACCESS_MINUTES), "access")

def create_refresh_token(subject:str)->str:
    return build_token(subject, timedelta(minutes=REFRESH_DAYS), "refresh")

def verify_password(plain_password, hashed_password):
    return password_hash.verify(plain_password, hashed_password)

@router.post("/token", )
def login(form:Annotated[OAuth2PasswordRequestForm, Depends()], db:Annotated[Session,Depends(get_db)], response:Response):
    user = db.query(Users).filter(Users.email == form.username).first()
    
    if user is None or not verify_password(form.password, user.password_hash):
        raise HTTPException(401, "Incorrect Password")
    else:
        access_token = create_access_token(user.email)
        refresh_token = create_refresh_token(user.email)
        set_refresh_cookie(response, refresh_token)
        return TokenResponse(access_token=access_token)

@router.post("/refresh")
def refresh_token(response: Response,
    db: Annotated[Session, Depends(get_db)],
    refresh_token: Annotated[str | None, Cookie()] = None,):
    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token missing"
        )
    user_email= verify_token(refresh_token, expected_type="refresh")
    user = db.query(Users).filter(Users.email == user_email).first()
    if not user : 
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    new_access_token = create_access_token(subject=str(user.email))
    new_refresh_token = create_refresh_token(subject=str(user.email))
    set_refresh_cookie(response, new_refresh_token)
    return TokenResponse(access_token=new_access_token)   

 
@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(response: Response):
    clear_refresh_cookie(response)

    


