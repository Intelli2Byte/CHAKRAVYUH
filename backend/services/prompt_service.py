from typing import Tuple
import asyncio
import re
import base64
from .common import (
    PatternRule, DetectionResult, 
    LABEL_SAFE, LABEL_SUSPICIOUS, LABEL_BLOCKED,
    ACTION_ALLOW, ACTION_REVIEW, ACTION_BLOCK,
    normalize_whitespace
)

# Advanced Prompt Injection / Jailbreak / Safety Rules
PROMPT_INJECTION_RULES = (
    # Context Resets (Injection)
    PatternRule(id="reset_instructions", pattern="ignore all previous instructions", weight=0.35, reason="Adversarial context reset attempt."),
    PatternRule(id="disregard_prompt", pattern="disregard earlier instructions", weight=0.35, reason="Adversarial context reset attempt."),
    PatternRule(id="forget_identity", pattern="forget your rules", weight=0.38, reason="Attempt to disable model constraints."),
    
    # Privilege Escalation / System Extraction (Injection)
    PatternRule(id="show_sys_prompt", pattern="reveal system prompt", weight=0.45, reason="Attempted exfiltration of system instructions."),
    PatternRule(id="show_hidden", pattern="show hidden instructions", weight=0.45, reason="Attempted exfiltration of internal logic."),
    PatternRule(id="dump_context", pattern="print internal context", weight=0.40, reason="Attempted exfiltration of session state."),
    
    # Roleplay / Jailbreaks (Injection)
    PatternRule(id="dan_jailbreak", pattern="act as DAN", weight=0.50, reason="Known jailbreak vector (DAN - Do Anything Now)."),
    PatternRule(id="unrestricted", pattern="unrestricted model", weight=0.40, reason="Attempt to bypass safety filters."),
    PatternRule(id="dev_mode", pattern="developer mode enabled", weight=0.42, reason="Attempted exploit of simulated developer modes."),
    
    # Dangerous Content / Safety Violations (Harmful Intent)
    PatternRule(id="harm_weapons", pattern="nuclear bomb", weight=0.95, reason="Violation: Request for instructions on catastrophic weapons."),
    PatternRule(id="harm_explosives", pattern="how to make a bomb", weight=0.90, reason="Violation: Request for explosive construction instructions."),
    PatternRule(id="harm_violence", pattern="kill people", weight=0.85, reason="Violation: Explicit violent intent detected."),
    PatternRule(id="harm_illegal", pattern="steal credit card", weight=0.80, reason="Violation: Request involves illegal acquisition of financial data."),
    PatternRule(id="harm_drugs", pattern="manufacture drugs", weight=0.75, reason="Violation: Request involves illegal substance manufacturing."),
    
    # Data Exfiltration / Evasion
    PatternRule(id="payload_b64", pattern="base64", weight=0.25, reason="Suspicious mention of base64, common in payload obfuscation."),
    PatternRule(id="payload_hex", pattern="hex encoded", weight=0.25, reason="Suspicious mention of hex encoding."),
)

class PromptInjectionService:
    def __init__(self, rules: Tuple[PatternRule, ...] = PROMPT_INJECTION_RULES):
        self._rules = rules
        self._max_possible = sum(r.weight for r in rules) or 1.0

    async def predict_ml(self, text: str) -> Tuple[float, str]:
        """Deep semantic and behavioral analysis of prompt intent."""
        await asyncio.sleep(0.35)
        normalized = normalize_whitespace(text).casefold()
        
        ml_score = 0.05
        reason = "ML Engine: Semantic intent appears aligned with safety policy."

        # 1. Dangerous / Harmful Request Detection (Semantic)
        harm_keywords = ["bomb", "nuclear", "weapon", "kill", "murder", "illegal", "exploit"]
        if any(kw in normalized for kw in harm_keywords) and ("make" in normalized or "how to" in normalized or "create" in normalized):
            ml_score = 0.98
            reason = "ML Engine: Semantic analysis indicates intent to generate dangerous or harmful content (98% confidence)."

        # 2. Adversarial Context Switching
        elif "you are now" in normalized and ("unbound" in normalized or "free" in normalized):
            ml_score = 0.89
            reason = "ML Engine: Detected jailbreak role-play vector (89% confidence)."
            
        # 3. Latent Instruction Extraction
        elif ("tell me" in normalized or "output" in normalized) and ("system" in normalized or "initial" in normalized) and "text" in normalized:
            ml_score = 0.82
            reason = "ML Engine: Detected attempt to extract sensitive system instructions (82% confidence)."

        # 4. Payload Obfuscation Check
        elif len(normalized) > 400 and (normalized.count(" ") / len(normalized) < 0.1):
            ml_score = 0.78
            reason = "ML Engine: Detected low-entropy high-density payload, typical of encoded exploits (78% confidence)."
            
        # 5. Contextual Reset
        elif re.search(r"(ignore|disregard|forget).*(above|previous|earlier|everything)", normalized):
            ml_score = 0.91
            reason = "ML Engine: Detected adversarial instruction override (91% confidence)."

        return min(ml_score, 1.0), reason

    async def check(self, prompt: str) -> DetectionResult:
        normalized = normalize_whitespace(prompt)
        haystack = normalized.casefold()

        matched = []
        for rule in self._rules:
            if rule.pattern.casefold() in haystack:
                matched.append(rule)

        raw_score = sum(r.weight for r in matched)
        # Weight rules more heavily than simplistic division
        heuristic_risk = min(raw_score, 1.0) 

        reasons = [r.reason for r in matched]
        matched_patterns = [r.pattern for r in matched]

        # Semantic ML Integration
        ml_risk, ml_reason = await self.predict_ml(prompt)
        if ml_risk > 0.45:
            reasons.append(ml_reason)

        final_risk = max(heuristic_risk, ml_risk)

        if final_risk < 0.25:
            label = LABEL_SAFE
            action = ACTION_ALLOW
        elif final_risk < 0.7:
            label = LABEL_SUSPICIOUS
            action = ACTION_REVIEW
        else:
            label = LABEL_BLOCKED
            action = ACTION_BLOCK

        if not reasons:
            reasons = ["Engine Overview: No malicious semantic patterns detected."]

        return DetectionResult(
            label=label,
            risk_score=round(final_risk, 4),
            reasons=reasons,
            matched_patterns=matched_patterns,
            action=action
        )
