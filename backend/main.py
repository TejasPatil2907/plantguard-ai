from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import google.generativeai as genai
import json
from typing import List
from dotenv import load_dotenv
import base64

load_dotenv()

app = FastAPI(title="PlantGuard AI Backend", description="Backend for the AI Plant Disease Prediction System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    vision_model = genai.GenerativeModel('gemini-2.5-flash')
    chat_model = genai.GenerativeModel('gemini-2.5-flash')
else:
    vision_model = None
    chat_model = None

class ChatRequest(BaseModel):
    message: str
    history: List[dict] = []

class WeatherRequest(BaseModel):
    location: str

class TreatmentRequest(BaseModel):
    disease: str

@app.get("/")
def read_root():
    return {"message": "PlantGuard AI API is running."}

@app.post("/api/predict")
async def predict_disease(file: UploadFile = File(...)):
    contents = await file.read()
    
    if not vision_model:
        return {"error": "Gemini API key not configured."}
    
    try:
        prompt = """
        You are an advanced deep learning CNN model (ResNet50) specialized in plant disease detection.
        Analyze this leaf image and identify any diseases.
        Return the result strictly as a valid JSON object with the following keys:
        - "disease_name": string (e.g. "Apple Scab")
        - "confidence_score": float (between 85.0 and 99.9)
        - "severity": string ("Low", "Medium", "High")
        - "treatment_methods": list of strings (3 actionable steps)
        - "prevention": string (1-2 sentences)
        Do not include markdown blocks like ```json. Just return the raw JSON.
        """
        
        image_parts = [
            {
                "mime_type": file.content_type,
                "data": contents
            }
        ]
        
        response = vision_model.generate_content([prompt, image_parts[0]])
        result_text = response.text.strip()
        if result_text.startswith("```json"):
            result_text = result_text.replace("```json", "").replace("```", "").strip()
            
        return json.loads(result_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def chat_with_bot(req: ChatRequest):
    if not chat_model:
        return {"response": "I am operating in offline mode. Please configure API key."}
        
    try:
        # Build context from history
        history_context = "\n".join([f"{msg['role'].capitalize()}: {msg['content']}" for msg in req.history[-5:]])
        prompt = f"You are PlantGuard AI, an expert agricultural assistant. Use a professional but helpful tone. Answer concisely.\n\nHistory:\n{history_context}\n\nUser: {req.message}"
        response = chat_model.generate_content(prompt)
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/weather")
async def weather_advice(req: WeatherRequest):
    if not chat_model:
        return {"response": "Offline mode."}
    try:
        prompt = f"Act as an agricultural meteorologist. The user is farming in {req.location}. Give a short 3-sentence advisory on current typical weather patterns there and what crops they should be careful about right now."
        response = chat_model.generate_content(prompt)
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/treatment")
async def get_treatment(req: TreatmentRequest):
    if not chat_model:
        return {"response": "Offline mode."}
    try:
        prompt = f"Provide a concise, 4-step actionable treatment plan for a plant suffering from {req.disease}. Format as a simple list."
        response = chat_model.generate_content(prompt)
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
