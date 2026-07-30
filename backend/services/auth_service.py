from sqlalchemy.orm import Session

from models import User
from schemas import UserRegister, UserLogin
from utils.security import (
    hash_password,
    verify_password,
    create_access_token,
)


# ==========================
# Register User
# ==========================

def register_user(db: Session, user: UserRegister):

    # Check if email already exists
    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing_user:
        return {
            "success": False,
            "message": "Email already registered"
        }

    # Create new user
    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "success": True,
        "message": "Registration Successful"
    }


# ==========================
# Login User
# ==========================

def login_user(db: Session, user: UserLogin):

    db_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if not db_user:
        return {
            "success": False,
            "message": "Invalid Email"
        }

    if not verify_password(
        user.password,
        db_user.password
    ):
        return {
            "success": False,
            "message": "Invalid Password"
        }

    token = create_access_token(
        {
            "user_id": db_user.id,
            "email": db_user.email
        }
    )

    return {
        "success": True,
        "access_token": token,
        "token_type": "bearer",
        "username": db_user.username
    }