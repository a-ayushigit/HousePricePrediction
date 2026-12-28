from pydantic import BaseModel,Field
from enum import Enum

class Quality(str,Enum):
    excellent = "Ex"
    good = "Gd"
    typical = "TA"
    fair = "Fa"
    poor = "Po"

class HouseFeatures(BaseModel):
    TotalHouseQuality: int = Field(ge=1,le=100)
    TotalSF:float = Field(gt=0.0)
    GrLivArea:float=Field(gt=0.0)
    TotalBathrooms:int = Field(ge=1)
    GarageCars:int = Field(ge=0)
    HouseAge:int = Field(ge=0)
    RemodAge:int = Field(ge=0)
    LotArea:float = Field(gt=0.0)
    ExterQual: Quality
    KitchenQual: Quality
    Neighborhood:str
    OverallQuality:int=Field(ge=1,le=10)
    OverallCond:int=Field(ge=1,le=10)
    YearBuilt:int=Field(gt=1870)
    YearRemod:int=Field(ge=1950)



