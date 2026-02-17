from datetime import datetime
from fastapi import APIRouter, HTTPException

router = APIRouter()

START_TIME = datetime.utcnow()

@router.get("/health")
def health(): 
    try:
        now = datetime.utcnow()
        uptime = (now - START_TIME).total_seconds()
        return {"status": "Ok", "uptime": uptime, "time-stamp": now.isoformat() + "Z"}
    except Exception as err:
        raise HTTPException(status_code=500, detail=f"Health Check Failed: {err}")