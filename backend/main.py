from api.history import router as history_router
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from api.upload import router as upload_router
from api.ask import router as ask_router
from api.documents import router as document_router

app = FastAPI(
    title="PODIS AI Backend"
)

# -------------------------------
# CORS Configuration
# -------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# Register API Routers
# -------------------------------

app.include_router(upload_router)
app.include_router(ask_router)
app.include_router(document_router)

# -------------------------------
# Home Route
# -------------------------------

app.include_router(history_router)

@app.get("/")
def home():
    return {
        "message": "PODIS Backend Running"
    }


# -------------------------------
# HTTP Exception Handler
# -------------------------------

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail
        }
    )

# -------------------------------
# Global Exception Handler
# -------------------------------

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    print(f"[ERROR] {exc}")

    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": "Internal Server Error",
            "message": str(exc)
        }
    )