from datetime import datetime

from sqlalchemy import Table,Column, Float, Integer, DateTime, String, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base 

class Prediction(Base):
    __tablename__ = "predictions"
    id:Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    OverallCondition:Mapped[int]=mapped_column(Integer, nullable=False)
    OverallQuality:Mapped[int]=mapped_column(Integer, nullable=False)
    TotalSF:Mapped[float]=mapped_column(Float,nullable=False)
    GrLivArea:Mapped[float]=mapped_column(Float,nullable=False)
    TotalBathrooms: Mapped[float] = mapped_column(Float, nullable=False)
    GarageCars:Mapped[int]=mapped_column(Integer,nullable=False)
    YearBuilt:Mapped[int]=mapped_column(Integer,nullable=False)
    YearRemod:Mapped[int]=mapped_column(Integer,nullable=False)
    LotArea:Mapped[float]=mapped_column(Float,nullable=False)
    ExterQual:Mapped[str]=mapped_column(String(64),nullable=False)
    KitchenQual:Mapped[str]=mapped_column(String(64),nullable=False)
    Neighborhood:Mapped[str]=mapped_column(String(64),nullable=False)
    PredictedPrice: Mapped[float | None] = mapped_column(Float, nullable=True)
    UserId:Mapped[int] = mapped_column(Integer, ForeignKey("users.id"))
    created_at:Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default = func.now())

    user:Mapped["Users"] = relationship("Users", back_populates="predictions")


class Users(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    username: Mapped[str] = mapped_column(
        String(64), nullable=False, unique=True
    )

    email: Mapped[str] = mapped_column(
        String(128), nullable=False, unique=True, index=True
    )

    password_hash: Mapped[str] = mapped_column(
        String(255), nullable=False
    )

    fullname: Mapped[str] = mapped_column(
        String(128), nullable=False
    )

    # One user can have multiple predictions
    predictions: Mapped[list["Prediction"]] = relationship(
        "Prediction",
        back_populates="user",
        cascade="all, delete-orphan"
    )

