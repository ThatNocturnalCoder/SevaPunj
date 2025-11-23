# config.py
import os
from dotenv import load_dotenv

load_dotenv()  # optional if you use a .env file

# Roboflow
ROBOFLOW_API_KEY = os.getenv("ROBOFLOW_API_KEY", "YOUR_ROBOFLOW_API_KEY")
ROBOFLOW_MODEL_URL = os.getenv(
    "ROBOFLOW_MODEL_URL",
    # Example: "https://classify.roboflow.com/public_grievance_redressal_sys/3"
    "https://classify.roboflow.com/YOUR_PROJECT_NAME/YOUR_VERSION"
)

# OpenAI
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "YOUR_OPENAI_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "YOUR_GEMINI_API_KEY")
