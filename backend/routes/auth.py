from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from database import get_db
from models import User
from schemas import UserRegister

from utils.security import (
    hash_password,
    verify_password,
    create_access_token,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# =====================================
# Register API
# =====================================

@router.post(
    "/register",
    summary="Register New User"
)
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password_hash=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "username": new_user.username,
        "email": new_user.email
    }


# =====================================
# Login API
# =====================================

@router.post(
    "/login",
    summary="Login User"
)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    print("\n" + "=" * 60)
    print("LOGIN REQUEST")
    print("=" * 60)

    print("Email entered :", form_data.username)
    print("Password entered :", form_data.password)

    db_user = (
        db.query(User)
        .filter(User.email == form_data.username)
        .first()
    )

    if db_user is None:
        print("❌ User not found")

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    print("✅ User found")
    print("Database Email :", db_user.email)
    print("Database Username :", db_user.username)
    print("Stored Hash :", db_user.password_hash)

    password_ok = verify_password(
        form_data.password,
        db_user.password_hash
    )

    print("Password Verification :", password_ok)

    if not password_ok:

        print("❌ Password mismatch")

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    print("✅ Login Successful")

    access_token = create_access_token(
        {
            "user_id": db_user.id,
            "username": db_user.username,
            "email": db_user.email
        }
    )

    print("Generated Token :", access_token[:50] + "...")

    return {
        "message": "Login Successful",
        "access_token": access_token,
        "token_type": "bearer",
        "username": db_user.username,
        "email": db_user.email
    }