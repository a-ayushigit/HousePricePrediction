from fastapi import FastAPI
from app.routes import prediction,users,get_predictions, register
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine,Base

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(prediction.router)
# app.include_router(users.router)
app.include_router(register.router)
app.include_router(get_predictions.router)
Base.metadata.create_all(bind=engine)

@app.get("/home")
def home():
    return {"message":"hello-world"}