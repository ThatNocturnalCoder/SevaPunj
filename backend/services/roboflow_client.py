import requests
import base64

MODEL_ID = "public_grievance_redressal_sys-kq55k"
VERSION = "5"
ROBOFLOW_API_KEY = "qXtp7fopTZwvq9ANCvtQ"

def classify_issue(image_bytes: bytes):
    url = f"https://classify.roboflow.com/{MODEL_ID}/{VERSION}?api_key={ROBOFLOW_API_KEY}"

    img_base64 = base64.b64encode(image_bytes).decode("ascii")

    response = requests.post(
        url,
        data=img_base64,
        headers={"Content-Type": "application/x-www-form-urlencoded"}   # IMPORTANT
    )

    result = response.json()

    predictions = result.get("predictions", [])
    top = predictions[0] if predictions else {}

    return {
        "predicted_class": top.get("class"),
        "confidence": top.get("confidence", 0),
        "raw": result
    }
