# services/complaint_service.py
from typing import Dict, Any
from services.roboflow_client import classify_issue
from services.gemini_client import generate_complaint_and_severity


# For now, simple in-memory storage (replace with DB later)
COMPLAINT_STORE: dict[str, dict[str, Any]] = {}
import uuid


def process_new_complaint(
    image_bytes: bytes,
    description: str | None,
    location: str | None,
    preferred_language: str = "en",
) -> dict[str, Any]:
    # 1. Classify issue using Roboflow model
    clf_result = classify_issue(image_bytes)
    issue_class = clf_result["predicted_class"]
    confidence = clf_result["confidence"]

    # 2. Generate severity + complaint text using OpenAI
    severity, complaint_text = generate_complaint_and_severity(
        issue_class=issue_class,
        confidence=confidence,
        user_description=description,
        location=location,
        preferred_language=preferred_language,
    )

    # 3. Create complaint object
    complaint_id = str(uuid.uuid4())

    complaint_data = {
        "id": complaint_id,
        "issue_class": issue_class,
        "model_confidence": confidence,
        "severity": severity,
        "location": location,
        "user_description": description,
        "generated_complaint": complaint_text,
        "status": "received",  # later: in_progress, resolved, etc.
    }

    COMPLAINT_STORE[complaint_id] = complaint_data
    return complaint_data


def get_complaint(complaint_id: str) -> dict[str, Any] | None:
    return COMPLAINT_STORE.get(complaint_id)
