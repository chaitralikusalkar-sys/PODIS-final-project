from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# AI Router
from routers.ai import router as ai_router

# Other Routers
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
# Routers
# ==========================
app.include_router(auth_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(settings_router)
app.include_router(dashboard_router)

# AI Router
app.include_router(ai_router)

# ==========================
# Home API
# ==========================
@app.get("/")
def home():
    return {
        "message": "PODIS Backend Running Successfully"
    }