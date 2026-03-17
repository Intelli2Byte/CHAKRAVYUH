from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

from services.phishing_service import PhishingService
from services.url_service import SuspiciousUrlService
from services.prompt_service import PromptInjectionService
from services.screenshot_service import ScreenshotService

app = FastAPI(title="Chakravyu Security Neural Matrix")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Services
phishing_service = PhishingService()
url_service = SuspiciousUrlService()
prompt_service = PromptInjectionService()
screenshot_service = ScreenshotService()

class AnalysisRequest(BaseModel):
    text: str

class UrlAnalysisRequest(BaseModel):
    url: str

class PromptAnalysisRequest(BaseModel):
    prompt: str

@app.post("/predict/email")
async def predict_email(request: AnalysisRequest):
    result = await phishing_service.check(request.text)
    return {
        "label": result.label.lower(),
        "result": result.label,
        "confidence": result.risk_score,
        "is_phishing": result.action == "block",
        "engine": "Phishing-Neural-v1",
        "reasons": result.reasons
    }

@app.post("/predict/url")
async def predict_url(request: UrlAnalysisRequest):
    result = await url_service.check(request.url)
    return {
        "label": result.label,
        "result": result.label,
        "confidence": result.risk_score,
        "is_phishing": result.action == "block",
        "engine": "URL-Heuristic-Hybrid",
        "reasons": result.reasons,
        "matched_patterns": result.matched_patterns
    }

@app.post("/predict/prompt")
async def predict_prompt(request: PromptAnalysisRequest):
    result = await prompt_service.check(request.prompt)
    return {
        "label": result.label,
        "result": result.label,
        "confidence": result.risk_score,
        "is_phishing": result.action == "block",
        "engine": "Prompt-Injection-Scanner",
        "reasons": result.reasons,
        "matched_patterns": result.matched_patterns
    }

@app.post("/predict/screenshot")
async def predict_screenshot(request: UrlAnalysisRequest):
    img_data = await screenshot_service.capture(request.url)
    if not img_data:
        return {"error": "Failed to capture screenshot"}
    return {"screenshot": img_data}

@app.get("/health")
def health():
    return {"status": "online", "services": ["phishing", "url", "prompt"]}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5006)
