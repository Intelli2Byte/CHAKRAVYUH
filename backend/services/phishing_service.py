import os
import pickle
import re
from .common import DetectionResult, LABEL_SAFE, LABEL_BLOCKED, ACTION_ALLOW, ACTION_BLOCK

class PhishingService:
    def __init__(self, model_path="model.pkl", vectorizer_path="vectorizer.pkl"):
        self.model_path = model_path
        self.vectorizer_path = vectorizer_path
        self.model = None
        self.vectorizer = None
        self.load_assets()

    def load_assets(self):
        if os.path.exists(self.model_path) and os.path.exists(self.vectorizer_path):
            try:
                with open(self.model_path, "rb") as f:
                    self.model = pickle.load(f)
                with open(self.vectorizer_path, "rb") as f:
                    self.vectorizer = pickle.load(f)
                return True
            except Exception as e:
                print(f"Error loading ML assets: {e}")
        return False

    def clean_text(self, text):
        text = str(text).lower()
        text = re.sub(r"http\S+", " ", text)
        text = re.sub(r"[^a-zA-Z ]", " ", text)
        return text

    def heuristic_predict(self, text):
        text = text.lower()
        phishing_signals = [
            r"verify your account", r"suspicious activity", r"urgent action",
            r"bank account", r"credit card", r"login immediately", r"password reset",
            r"gift card", r"won a prize", r"lottery", r"unusual login", r"limited time",
            r"action required", r"official notice", r"security alert", r"update now"
        ]
        
        score = 0
        matches = []
        for signal in phishing_signals:
            if re.search(signal, text):
                score += 0.25
                matches.append(signal)
                
        is_phishing = score >= 0.5
        confidence = min(0.65 + (score * 0.1), 0.99) if is_phishing else 0.85 - (score * 0.1)
        
        return DetectionResult(
            label="Phishing Email" if is_phishing else "Safe Email",
            risk_score=float(confidence),
            reasons=matches if matches else ["No obvious heuristic signals detected."],
            matched_patterns=matches,
            action=ACTION_BLOCK if is_phishing else ACTION_ALLOW
        )

    async def check(self, text: str) -> DetectionResult:
        if not text:
            return DetectionResult(label="Error", risk_score=0.0, reasons=["No text provided"], matched_patterns=[], action=ACTION_ALLOW)

        if self.model and self.vectorizer:
            try:
                cleaned = self.clean_text(text)
                vec = self.vectorizer.transform([cleaned])
                prediction = self.model.predict(vec)[0]
                conf = self.model.predict_proba(vec)[0]
                
                is_phishing = bool(prediction == 1)
                return DetectionResult(
                    label="Phishing Email" if is_phishing else "Safe Email",
                    risk_score=float(conf[prediction]),
                    reasons=["ML Logic Regression (TF-IDF) analysis."],
                    matched_patterns=[],
                    action=ACTION_BLOCK if is_phishing else ACTION_ALLOW
                )
            except Exception as e:
                print(f"ML Prediction Error: {e}")
        
        return self.heuristic_predict(text)
