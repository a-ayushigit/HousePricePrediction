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
# backend\app\models.py
BASE_DIR = Path(__file__).resolve().parents[1]

MODEL_PATH = BASE_DIR/"model"/"house_price_prediction_model.pkl"
router = APIRouter(prefix="/predict", tags=["Prediction"])
Base.metadata.create_all(bind=engine)
model = joblib.load(MODEL_PATH)

@router.post("/")
def predict_price(house: HouseFeatures, db:Session = Depends(get_db)):
    print(house)
    features = pd.DataFrame([{
        "TotalHouseQuality": house.TotalHouseQuality,
        "TotalSF": house.TotalSF,
        "GrLivArea": house.GrLivArea,
        "TotalBathrooms": house.TotalBathrooms,
        "GarageCars": house.GarageCars,
        "HouseAge": house.HouseAge,
        "RemodAge": house.RemodAge,
        "LotArea": house.LotArea,
        "ExterQual": house.ExterQual,
        "KitchenQual": house.KitchenQual,
        "Neighborhood":house.Neighborhood
    }])
    
    prediction = model.predict(features)
    predicted_price = float(np.expm1(prediction[0]))

    new_prediction=Prediction(
          OverallQuality= house.OverallQuality,
          OverallCondition= house.OverallCond,
          GrLivArea= house.GrLivArea,
          GarageCars=house.GarageCars,
          TotalSF=house.TotalSF,
          YearBuilt=house.YearBuilt,
          YearRemod=house.YearRemod,
          ExterQual=house.ExterQual,
          KitchenQual=house.KitchenQual,
          Neighborhood=house.Neighborhood,
          LotArea=house.LotArea,
          TotalBathrooms=house.TotalBathrooms,
          PredictedPrice=predicted_price
          )
    db.add(new_prediction)
    db.commit()
    db.refresh(new_prediction)

    return {
        "id":new_prediction.id,
        "predicted price":predicted_price
    }