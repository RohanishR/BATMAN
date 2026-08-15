from fastapi import FastAPI

from backend.app.db.database import engine, Base
from models import Mission


Base.metadata.create_all(bind=engine)

app = FastAPI()


@app.get("/")
def home():
    return {
        "message": "BATMAN backend is running"
    }