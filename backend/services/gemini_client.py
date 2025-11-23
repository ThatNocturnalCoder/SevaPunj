# services/gemini_client.py

import json
from google.genai import Client
from google.genai.types import GenerateContentConfig
from config import GEMINI_API_KEY

client = Client(api_key=GEMINI_API_KEY)

def generate_complaint_and_severity(issue_class, confidence, user_description, location, preferred_language="en"):

    prompt = f"""
You are an assistant for an Indian civic grievance platform called SevaPunj.

Detected issue type: {issue_class}
Confidence: {confidence:.2f}

User Description:
{user_description or "Not provided"}

Location:
{location or "Not provided"}

Tasks:
1. Decide severity: low, medium, high, critical.
2. Write a formal Indian civic complaint.
3. Return STRICT JSON with keys severity and complaint.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=GenerateContentConfig(
            temperature=0.4,
            max_output_tokens=500,
            response_mime_type="application/json"
        )
    )

    data = json.loads(response.text)

    return data["severity"], data["complaint"]
