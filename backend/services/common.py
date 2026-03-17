from dataclasses import dataclass
from typing import List, Optional

@dataclass(frozen=True)
class PatternRule:
    id: str
    pattern: str
    weight: float
    reason: str

@dataclass(frozen=True)
class DetectionResult:
    label: str
    risk_score: float
    reasons: List[str]
    matched_patterns: List[str]
    action: str

LABEL_SAFE = "safe"
LABEL_SUSPICIOUS = "suspicious"
LABEL_BLOCKED = "blocked"

ACTION_ALLOW = "allow"
ACTION_REVIEW = "review"
ACTION_BLOCK = "block"

def normalize_whitespace(text: str) -> str:
    return " ".join(text.split())
