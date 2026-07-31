from datetime import datetime, timedelta

from jose import jwt, JWTError
from passlib.context import CryptContext


# ==========================
# JWT Configuration
# ==========================

SECRET_KEY = "podis_secret_key_2026"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60


# ==========================
# Password Hashing
# ==========================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# ==========================
# Hash Password
# ==========================

def hash_password(password: str):
    """
    Hash password using bcrypt.

    bcrypt supports maximum 72 bytes,
    so password is safely truncated.
    """

    password = password.encode(
        "utf-8"
    )[:72].decode(
        "utf-8",
        errors="ignore"
    )

    return pwd_context.hash(password)


# ==========================
# Verify Password
# ==========================

def verify_password(
    plain_password: str,
    hashed_password: str
):
    """
    Verify plain password against stored hash.
    """

    plain_password = plain_password.encode(
        "utf-8"
    )[:72].decode(
        "utf-8",
        errors="ignore"
    )

    return pwd_context.verify(
        plain_password,
        hashed_password
    )


# ==========================
# Create JWT Token
# ==========================

def create_access_token(data: dict):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update(
        {
            "exp": expire
        }
    )

    token = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token


# ==========================
# Verify JWT Token
# ==========================

def verify_access_token(token: str):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:

        return None