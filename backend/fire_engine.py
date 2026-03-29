from pydantic import BaseModel
from typing import List, Dict, Any
from llm_engine import get_ai_insight

class FIREInput(BaseModel):
    current_age: int
    retirement_age: int
    monthly_income: float
    monthly_expenses: float
    current_savings: float
    expected_return_pct: float = 12.0  # Default 12% for equity-heavy India
    inflation_pct: float = 6.0        # Default 6% for India

def calculate_fire_plan(data: FIREInput) -> Dict[str, Any]:
    years_to_retire = data.retirement_age - data.current_age
    if years_to_retire <= 0:
        return {"error": "Retirement age must be greater than current age"}

    # Calculate future monthly expenses at retirement (inflation adjusted)
    future_expenses = data.monthly_expenses * ((1 + data.inflation_pct/100) ** years_to_retire)
    
    # Retirement Corpus using the 4% rule (25x annual expenses)
    # Adjusted for India, often 30-40x is recommended, but we'll use 30x
    required_corpus = future_expenses * 12 * 30
    
    # Project current savings growth
    projected_savings = data.current_savings * ((1 + data.expected_return_pct/100) ** years_to_retire)
    
    # Shortfall
    shortfall = max(0.0, required_corpus - projected_savings)
    
    # Monthly SIP required to bridge the shortfall
    # Formula: FV = P * [((1 + r)^n - 1) / r] * (1 + r)
    monthly_rate = (data.expected_return_pct/100) / 12
    months = years_to_retire * 12
    
    if monthly_rate > 0:
        required_sip = shortfall / ((( (1 + monthly_rate)**months ) - 1) / monthly_rate * (1 + monthly_rate))
    else:
        required_sip = shortfall / months

    # Projection Curve for Chart
    projection_curve = []
    current_balance = data.current_savings
    for year in range(years_to_retire + 1):
        age = data.current_age + year
        projection_curve.append({
            "age": age,
            "balance": round(current_balance),
            "target": round(required_corpus * (year/years_to_retire)) if years_to_retire > 0 else round(required_corpus)
        })
        # Mock growth for next year
        current_balance = (current_balance + (required_sip * 12)) * (1 + data.expected_return_pct/100)

    # Get AI-powered advice
    ai_advice = get_ai_insight("FIRE Path Planner", {
        "current_age": data.current_age,
        "retirement_age": data.retirement_age,
        "corpus_needed": round(required_corpus),
        "monthly_sip_required": round(required_sip),
        "years_to_retirement": years_to_retire
    })

    return {
        "retirement_age": data.retirement_age,
        "corpus_needed": round(required_corpus),
        "monthly_sip_required": round(required_sip),
        "future_monthly_expenses": round(future_expenses),
        "years_to_retirement": years_to_retire,
        "projection_curve": projection_curve,
        "ai_insight": ai_advice
    }
