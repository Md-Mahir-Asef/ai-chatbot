from datetime import datetime
from fastapi import APIRouter, HTTPException
from loguru import logger

router = APIRouter()

START_TIME = datetime.utcnow()

@router.get("/health")
def health(): 
    try:
        now = datetime.utcnow()
        uptime = (now - START_TIME).total_seconds()
        logger.info("Successfully Get health data.")
        return {"status": "Ok", "uptime": uptime, "time-stamp": now.isoformat() + "Z"}
    except Exception as err:
        logger.error(f"Error: Cannot get health data. {err}")
        raise HTTPException(status_code=500, detail=f"Health Check Failed: {err}")