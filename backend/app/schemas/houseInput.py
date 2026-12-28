from pydantic import BaseModel, Field
from enum import Enum

class Quality(str,Enum):
    excellent = "Ex"
    good = "Gd"
    typical = "TA"
    fair = "Fa"
    poor = "Po"
class HouseInput(BaseModel):
    OverallQuality:int = Field(ge=1, le=10)
    OverallCondition:int = Field(ge=1, le=10)
    GrLivArea: float = Field(gt=0)
    GarageCars: int = Field(ge=0)
    TotalSF: float = Field(gt=300)
    YearBuilt:int=Field(gt=1870)
    YearRemod:int=Field(ge=1950)
    ExterQuality: Quality
    KitchenQuality: Quality
    Neighborhood:str
    LotArea:float = Field(gt=1000)
    TotalBathrooms:int=Field(ge=1)
    Prediction:float=Field(gt=0)
