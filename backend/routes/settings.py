from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Settings
from schemas import SettingsUpdate
from utils.dependencies import get_current_user

router = APIRouter(
    prefix="/settings",
    tags=["Settings"]
)


# =====================================
# Get User Settings
# =====================================

@router.get("/")
def get_settings(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user_id = current_user["user_id"]

    settings = db.query(Settings).filter(
        Settings.user_id == user_id
    ).first()

    if not settings:

        settings = Settings(
            user_id=user_id,
            theme="Light",
            answer_mode="AI Explanation",
            offline_mode=True
        )

        db.add(settings)
        db.commit()
        db.refresh(settings)

    return settings


# =====================================
# Update User Settings
# =====================================

@router.put("/")
def update_settings(
    data: SettingsUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user_id = current_user["user_id"]

    settings = db.query(Settings).filter(
        Settings.user_id == user_id
    ).first()

    if not settings:

        settings = Settings(
            user_id=user_id,
            theme="Light",
            answer_mode="AI Explanation",
            offline_mode=True
        )

        db.add(settings)
        db.commit()
        db.refresh(settings)

    settings.theme = data.theme
    settings.answer_mode = data.answer_mode
    settings.offline_mode = data.offline_mode

    db.commit()
    db.refresh(settings)

    return {
        "message": "Settings updated successfully",
        "settings": settings
    }


# =====================================
# Reset Settings
# =====================================

@router.delete("/reset")
def reset_settings(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    user_id = current_user["user_id"]

    settings = db.query(Settings).filter(
        Settings.user_id == user_id
    ).first()

    if settings:

        settings.theme = "Light"
        settings.answer_mode = "AI Explanation"
        settings.offline_mode = True

        db.commit()
        db.refresh(settings)

    return {
        "message": "Settings reset successfully"
    }