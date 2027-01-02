from fastapi import Response 
from dotenv import load_dotenv
import os
load_dotenv()

REFRESH_COOKIE_NAME=os.getenv("REFRESH_COOKIE_NAME", "refresh_cookie") 
REFRESH_TOKEN_EXPIRE_DAYS=int(os.getenv("REFRESH_DAYS","7"))

def set_refresh_cookie(response:Response, refresh_token:str)->None:
    response.set_cookie(
        key=REFRESH_COOKIE_NAME,
        value=refresh_token,
        httponly=True,
        secure=True, 
        samesite="strict",
        max_age=REFRESH_TOKEN_EXPIRE_DAYS*24*60*60,
        path="/auth"

    )

def clear_refresh_cookie(response:Response)->None:
    response.delete_cookie(
        key=REFRESH_COOKIE_NAME,
        httponly=True, 
        secure=True, 
        samesite="strict",
        path="/auth"
    )