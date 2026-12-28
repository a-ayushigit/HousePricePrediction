from pydantic import BaseModel,Field

class User(BaseModel):
    username:str
    email:str|None
    full_name:str|None