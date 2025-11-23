# models.py
from pydantic import BaseModel
from typing import Optional, Literal


class ComplaintCreateResponse(BaseModel):
    id: str
    issue_class: str
    model_confidence: float
    severity: Literal["low", "medium", "high", "critical"]
    location: Optional[str]
    user_description: Optional[str]
    generated_complaint: str
    status: str


class ComplaintStatusResponse(BaseModel):
    id: str
    status: str
    severity: str
    issue_class: str
    location: Optional[str]
    generated_complaint: str
