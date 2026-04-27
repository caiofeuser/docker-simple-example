from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db = {
    "users": [
        {"id": 1, "name": "Caio"},
        {"id": 2, "name": "Daniel"},
        {"id": 3, "name": "Antoine"},
        {"id": 4, "name": "Lorenzo"},
        {"id": 5, "name": "Mariah"},
        {"id": 6, "name": "Tizio"},
    ]
}


@app.get("/")
async def root():
    return {"message": "Up and running!"}


@app.get("/users")
async def users():
    return db.get("users")
