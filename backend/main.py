from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from services.complaint_service import process_new_complaint
from models import ComplaintCreateResponse

app = FastAPI(title="SevaPunj Backend", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/complaints", response_model=ComplaintCreateResponse)
async def create_complaint(
    image: UploadFile = File(...),
    description: str = Form(None),
    location: str = Form(None),
    preferred_language: str = Form("en")
):
    if image.content_type is None or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image.")

    image_bytes = await image.read()

    try:
        complaint = process_new_complaint(
            image_bytes=image_bytes,
            description=description,
            location=location,
            preferred_language=preferred_language,
        )
        return ComplaintCreateResponse(**complaint)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
async def root():
    return {"message": "SevaPunj backend is running with AI severity + complaint generation"}
