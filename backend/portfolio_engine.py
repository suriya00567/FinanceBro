from pydantic import BaseModel
from typing import List, Dict, Any
from llm_engine import get_ai_insight

class PortfolioItem(BaseModel):
    name: str
    category: str # "Equity", "Debt", "Gold", "Real Estate", "Cash"
    amount: float

class PortfolioXRayInput(BaseModel):
    items: List[PortfolioItem]

def analyze_portfolio(data: PortfolioXRayInput) -> Dict[str, Any]:
    total_value = sum(item.amount for item in data.items)
    if total_value == 0:
        return {"error": "Portfolio is empty"}

    # Categorize and aggregate
    allocation = {
        "Equity": 0.0,
        "Debt": 0.0,
        "Gold": 0.0,
        "Real Estate": 0.0,
        "Cash": 0.0
    }
    
    for item in data.items:
        if item.category in allocation:
            allocation[item.category] += item.amount
            
    # Calculate percentages
    allocation_pct = {k: round((v / total_value) * 100, 1) for k, v in allocation.items()}
    
    # Simple diversification check & insights
    insights = []
    
    # Rule 1: High Cash
    if allocation_pct["Cash"] > 20:
        insights.append({
            "type": "warning",
            "message": f"High Cash Drag: {allocation_pct['Cash']}% is in cash. You're losing value to inflation."
        })
    
    # Rule 2: Low Equity for long term (assuming investor wants growth)
    if allocation_pct["Equity"] < 40:
        insights.append({
            "type": "info",
            "message": "Conservative Growth: Consider increasing equity for better long-term FIRE results."
        })
        
    # Rule 3: High Equity Risk
    if allocation_pct["Equity"] > 80:
        insights.append({
            "type": "warning",
            "message": "High Volatility: Over 80% in equity. Consider adding debt/gold for stability."
        })

    # Rule 4: Gold Diversification
    if allocation_pct["Gold"] < 5:
        insights.append({
            "type": "tip",
            "message": "Hedge Missing: Adding 5-10% Gold can help during market crashes."
        })

    # Get AI-powered advice
    ai_advice = get_ai_insight("Portfolio X-Ray", {
        "allocation_pct": allocation_pct,
        "rule_based_insights": insights
    })

    return {
        "total_value": round(total_value),
        "allocation_percentage": allocation_pct,
        "allocation_amounts": allocation,
        "insights": insights,
        "ai_insight": ai_advice
    }
