
from pydantic import BaseModel,Field,EmailStr, field_validator


class TokenResponse(BaseModel):
    access_token : str
    token_type : str = "bearer"