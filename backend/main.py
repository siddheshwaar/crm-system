
import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from fastapi import FastAPI

load_dotenv()

DB_HOST = os.getenv("DB_HOST")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

DATABASE_URL = (
    f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}"
    f"@{DB_HOST}/{DB_NAME}"
)

engine = create_engine(DATABASE_URL)

app = FastAPI(title="NEXCRM Backend")


@app.get("/")
def home():
    return {"message": "NEXCRM Backend is running"}


@app.get("/test-db")
def test_database():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"message": "MySQL connected successfully!"}
    except Exception as error:
        return {"message": "Database connection failed", "error": str(error)}
