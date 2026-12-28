import joblib
import numpy as np 
from pathlib import Path
import pandas as pd

from fastapi import APIRouter,Depends
from sqlalchemy.orm import Session
from app.schemas.house import HouseFeatures
from app.schemas.houseInput import HouseInput
from app.models import Prediction
from app.database import get_db, Base, engine

router = APIRouter(prefix="/predictions", tags=["Get predictions"])


@router.get("/")
def get_predictions(db:Session = Depends(get_db)):

    predictions = db.query(Prediction).order_by(Prediction.created_at.desc()).all()
    return [
        {
            "OverallQuality": p.OverallQuality,
            "OverallCondition": p.OverallCondition,
            "GrLivArea": p.GrLivArea,
            "GarageCars":p.GarageCars,
            "TotalSF":p.TotalSF,
            "YearBuilt":p.YearBuilt,
            "YearRemod":p.YearRemod,
            "ExterQuality":p.ExterQual,
            "KitchenQuality":p.KitchenQual,
            "Neighborhood":p.Neighborhood,
            "LotArea":p.LotArea,
            "TotalBathrooms":p.TotalBathrooms,
            "Prediction":p.PredictedPrice
        }
        for p in predictions
    ]