from fastapi import APIRouter
from pydantic import BaseModel

from utils.auth import create_access_token

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


@router.post("/login")
def login(data: LoginRequest):

    # Demo credentials
    if data.username == "admin" and data.password == "admin123":

        token = create_access_token(data.username)

        return {
            "success": True,
            "access_token": token,
            "token_type": "Bearer"
        }

    return {
        "success": False,
        "message": "Invalid username or password"
    }