from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker,declarative_base
from dotenv import load_dotenv
import os 

load_dotenv()


PASSWORD = os.getenv("PASSWORD")
DATABASE_URL = URL.create(
    drivername="postgresql+psycopg2",
    username="postgres",
    password=f"{PASSWORD}",
    host="localhost",
    port=5432,
    database="house_price_db"
)

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()






