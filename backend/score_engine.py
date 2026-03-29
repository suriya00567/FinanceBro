from pydantic import BaseModel
from typing import Dict, Any
from llm_engine import get_ai_insight

class FinancialData(BaseModel):
    monthly_income: float
    monthly_expenses: float
    savings_balance: float = 0.0
    monthly_emi: float = 0.0
    monthly_investments: float = 0.0
    has_life_insurance: bool = False
    has_health_insurance: bool = False

def calculate_health_score(data: FinancialData) -> Dict[str, Any]:
    income = max(data.monthly_income, 1.0)
    expenses = data.monthly_expenses
    
    # 1. Emergency Fund (25 pts) - Target: 6 months of expenses
    target_em_fund = expenses * 6.0
    if target_em_fund > 0:
        em_ratio = min(data.savings_balance / target_em_fund, 1.0)
    else:
        em_ratio = 1.0
    em_score = em_ratio * 25.0
    
    # 2. Debt Ratio (25 pts) - Target: EMI < 30% of income
    debt_ratio = data.monthly_emi / income
    if debt_ratio >= 0.5:
        debt_score = 0.0
    elif debt_ratio == 0:
        debt_score = 25.0
    else:
        # Scales linearly from 0% (25 pts) to 50% (0 pts)
        debt_score = max(0.0, 25.0 - (debt_ratio / 0.5) * 25.0)
        
    # 3. Investment Ratio (25 pts) - Target: Investment >= 20% of income
    invest_ratio = data.monthly_investments / income
    invest_score = min((invest_ratio / 0.2) * 25.0, 25.0)
    
    # 4. Insurance (25 pts)
    insurance_score = 0.0
    if data.has_health_insurance:
        insurance_score += 12.5
    if data.has_life_insurance:
        insurance_score += 12.5
        
    total_score = round(em_score + debt_score + invest_score + insurance_score)
    
    breakdown = {
        "emergency_fund": {"score": round(em_score, 1), "max": 25, "percentage": round((em_score/25)*100)},
        "debt_health": {"score": round(debt_score, 1), "max": 25, "percentage": round((debt_score/25)*100)},
        "investment_ratio": {"score": round(invest_score, 1), "max": 25, "percentage": round((invest_score/25)*100)},
        "insurance_coverage": {"score": round(insurance_score, 1), "max": 25, "percentage": round((insurance_score/25)*100)}
    }
    
    # Simple rule-based insight
    if total_score >= 80:
        insight = "Excellent! You are on a solid path to financial independence."
    elif total_score >= 60:
        insight = "Good foundation, but there are areas to optimize for better wealth growth."
    elif total_score >= 40:
        insight = "Fair health. Prioritize building an emergency fund and clearing high-interest debt."
    else:
        insight = "Critical health. You need a strict budget focusing on essentials and removing debt."
        
    # Get AI-powered advice
    ai_advice = get_ai_insight("Health Score Diagnostic", {
        "score": total_score,
        "breakdown": breakdown,
        "rule_based_insight": insight
    })

    return {
        "score": total_score,
        "breakdown": breakdown,
        "insight": ai_advice
    }
