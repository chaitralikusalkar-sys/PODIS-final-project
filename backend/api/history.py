from fastapi import APIRouter, HTTPException

from services.history_service import (
    get_history,
    delete_history
)


router = APIRouter(
    prefix="/history",
    tags=["History"]
)



@router.get("/")
def read_history():

    return get_history()



@router.delete("/{history_id}")
def remove_history(history_id:int):

    deleted = delete_history(history_id)


    if not deleted:

        raise HTTPException(
            status_code=404,
            detail="History not found"
        )


    return {
        "success": True,
        "message": "History deleted"
    }