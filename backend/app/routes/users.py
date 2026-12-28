from typing import Annotated
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from fastapi import APIRouter

router = APIRouter(prefix='/users', tags=['Login'])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl='token')



@router.get("/me")
async def read_cur_user(token:Annotated[str, Depends(oauth2_scheme)]):
    return {"token" : token}


