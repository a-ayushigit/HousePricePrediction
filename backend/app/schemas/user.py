from pydantic import BaseModel,Field,EmailStr, field_validator
from typing import Annotated
import re 



class User(BaseModel):
    username:str = Field(min_length = 5, max_length = 32, pattern=r"^[a-zA-Z0-9_]+$")
    password:str = Field(min_length = 8, max_length=72)
    email:EmailStr
    fullname:str = Field(min_length=3, max_length=50)

    @field_validator("username","email")
    @classmethod
    def normalize_lowercase(cls, value:str)->str:
        return value.strip().lower()


    @field_validator("fullname")
    @classmethod
    def validate_fullname(cls, value:str)->str:
        cleaned = " ".join(value.split())
        if not re.match(r"^[\w\s\-'.]+$", cleaned, re.UNICODE):
            raise ValueError("Full name contains invalid characters")
        return cleaned

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, value:str) -> str:
        if len(value.encode('utf-8')) > 72:
            raise ValueError("Password cannot exceed 72 bytes")
        if not re.search('[A-Z]', value):
            raise ValueError("Password must contain at least one uppercase letter")
        if not re.search(r"[a-z]", value):
            raise ValueError("Password must contain at least one lowercase letter")
        if not re.search(r"\d", value):
            raise ValueError("Password must contain at least one number")
        return value



