
from pydantic import BaseModel,Field,EmailStr, field_validator


class token(BaseModel):
    access_token : str
    token_type : str