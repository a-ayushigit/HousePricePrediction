from sqlalchemy import Table,Column, Float, Integer, DateTime, String
from sqlalchemy.sql import func

from app.database import Base 

class Prediction(Base):
    __tablename__ = "predictions"
    id = Column(Integer, primary_key=True, index=True)
    OverallCondition=Column(Integer, nullable=False)
    OverallQuality=Column(Integer, nullable=False)
    TotalSF=Column(Float,nullable=False)
    GrLivArea=Column(Float,nullable=False)
    TotalBathrooms=Column(Integer,nullable=False)
    GarageCars=Column(Integer,nullable=False)
    YearBuilt=Column(Integer,nullable=False)
    YearRemod=Column(Integer,nullable=False)
    LotArea=Column(Float,nullable=False)
    ExterQual=Column(String(64),nullable=False)
    KitchenQual=Column(String(64),nullable=False)
    Neighborhood=Column(String(64),nullable=False)
    PredictedPrice=Column(Float)

    created_at=Column(DateTime(timezone=True),server_default = func.now())

