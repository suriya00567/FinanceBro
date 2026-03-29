from pydantic import BaseModel
from typing import Dict, Any, List
from llm_engine import get_ai_insight

class TaxInput(BaseModel):
    annual_salary: float
    investments_80c: float = 0.0 # Max 1.5L
    nps_80ccd: float = 0.0      # Max 50k
    medical_insurance: float = 0.0 # Max 25k/50k
    hra_exemption: float = 0.0
    standard_deduction: float = 75000.0 # FY 2024-25

def calculate_old_regime(data: TaxInput) -> float:
    # Basic Old Regime Calculation (FY 24-25 style approx)
    deductions = data.standard_deduction + min(data.investments_80c, 150000) + min(data.nps_80ccd, 50000) + min(data.medical_insurance, 25000) + data.hra_exemption
    taxable = max(0.0, data.annual_salary - deductions)
    
    tax = 0.0
    if taxable <= 250000: return 0.0
    
    # Slabs
    if taxable > 1500000:
        tax += (taxable - 1500000) * 0.30
        taxable = 1500000
    if taxable > 1200000:
        tax += (taxable - 1200000) * 0.20
        taxable = 1200000
    if taxable > 1000000:
        tax += (taxable - 1000000) * 0.15
        taxable = 1000000
    if taxable > 700000:
        tax += (taxable - 700000) * 0.10
        taxable = 700000
    if taxable > 300000:
        tax += (taxable - 300000) * 0.05
        
    # Rebat 87A (if income <= 5L in old - usually, but simplifying here)
    if data.annual_salary - deductions <= 500000: tax = 0.0
    
    return tax * 1.04 # 4% Cess

def calculate_new_regime(data: TaxInput) -> float:
    # New Regime Calculation (FY 24-25)
    # Standard deduction of 75k applies to New Regime too now
    taxable = max(0.0, data.annual_salary - data.standard_deduction)
    
    tax = 0.0
    # No tax up to 3L
    if taxable > 1500000:
        tax += (taxable - 1500000) * 0.30
        taxable = 1500000
    if taxable > 1200000:
        tax += (taxable - 1200000) * 0.20
        taxable = 1200000
    if taxable > 900000:
        tax += (taxable - 900000) * 0.15
        taxable = 900000
    if taxable > 600000:
        tax += (taxable - 600000) * 0.10
        taxable = 600000
    if taxable > 300000:
        tax += (taxable - 300000) * 0.05
        
    # 87A Rebate in New: Income up to 7L = 0 tax
    if data.annual_salary - 75000 <= 700000: tax = 0.0
    
    return tax * 1.04 # 4% Cess

def analyze_tax(data: TaxInput) -> Dict[str, Any]:
    old_tax = calculate_old_regime(data)
    new_tax = calculate_new_regime(data)
    
    savings = old_tax - new_tax
    recommended = "New" if new_tax < old_tax else "Old"
    
    # Suggestions
    suggestions = []
    if data.investments_80c < 150000:
        suggestions.append(f"Invest ₹{150000 - data.investments_80c} more in ELSS/PPF to max 80C.")
    if data.nps_80ccd < 50000:
        suggestions.append(f"Invest ₹{50000 - data.nps_80ccd} more in NPS for extra 80CCD(1B) benefit.")

    # Get AI-powered advice
    ai_advice = get_ai_insight("Tax Advisor", {
        "recommended_regime": recommended,
        "savings": round(abs(savings)),
        "suggestions": suggestions
    })

    return {
        "old_tax": round(old_tax),
        "new_tax": round(new_tax),
        "savings": round(abs(savings)),
        "recommended_regime": recommended,
        "suggestions": suggestions,
        "ai_insight": ai_advice
    }
