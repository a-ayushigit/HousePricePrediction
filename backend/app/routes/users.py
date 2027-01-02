# from typing import Annotated
# from sqlalchemy.ext.asyncio import AsyncSession
# from fastapi import Depends

# from fastapi import APIRouter
# from auth import (create_access_token, hash_password, oauth2_scheme, verify_access_token, verify_password)
# from app.models import Users
# from config import settings
# from app.database import get_db
# from app.schemas import token, user

# router = APIRouter(prefix='/users', tags=['Users'])

# @router.post("/token")
# async def create_user(user: Users, db:Annotated[AsyncSession, Depends(get_db)]):
#     pass




