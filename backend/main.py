from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

# Existing API Routers
from api.upload import router as upload_router
from api.ask import router as ask_router
from api.documents import router as document_router
from api.history import router as history_router

# New Routers
from routers.ai import router as ai_router

from routes.dashboard import router as dashboard_router
from routes.auth import router as auth_router
from routes.documents import router as document_router
from routes.chat import router as chat_router
from routes.settings import router as settings_router

app = FastAPI(
    title="PODIS Backend",
    version="1.0"
)

# ==========================
# CORS Configuration
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# Register Existing API Routers
# ==========================
app.include_router(upload_router)
app.include_router(ask_router)
app.include_router(document_router)
app.include_router(history_router)

# ==========================
# Register New Routers
# ==========================
app.include_router(auth_router)
app.include_router(chat_router)
app.include_router(settings_router)
app.include_router(dashboard_router)
app.include_router(ai_router)

# ==========================
# Home Route
# ==========================
@app.get("/")
def home():
    return {
        "message": "PODIS Backend Running Successfully"
    }


# ==========================
# HTTP Exception Handler
# ==========================
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail
        }
    )


# ==========================
# Global Exception Handler
# ==========================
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