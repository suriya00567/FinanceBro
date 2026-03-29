from fastapi import FastAPI, Body, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import get_supabase
from fire_engine import FIREInput, calculate_fire_plan
from portfolio_engine import PortfolioXRayInput, analyze_portfolio
from tax_engine import TaxInput, analyze_tax
from score_engine import FinancialData, calculate_health_score

app = FastAPI(title="FinanceBro API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthResponse(BaseModel):
    status: str
    message: str

@app.get("/", response_model=HealthResponse)
def read_root():
    return {"status": "ok", "message": "FinanceBro API is running!"}

@app.post("/api/health-score")
def get_money_health_score(data: FinancialData = Body(...)):
    try:
        score_data = calculate_health_score(data)
        return {"status": "success", "data": score_data}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.post("/api/fire-plan")
def get_fire_plan(data: FIREInput = Body(...)):
    try:
        plan_data = calculate_fire_plan(data)
        return {"status": "success", "data": plan_data}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.post("/api/portfolio-xray")
def get_portfolio_xray(data: PortfolioXRayInput = Body(...)):
    try:
        xray_data = analyze_portfolio(data)
        return {"status": "success", "data": xray_data}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.post("/api/tax-advisor")
def get_tax_advice(data: TaxInput = Body(...)):
    try:
        tax_data = analyze_tax(data)
        return {"status": "success", "data": tax_data}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/api/health", response_model=HealthResponse)
def get_health():
    supabase = get_supabase()
    db_status = "connected" if supabase else "not configured"
    return {"status": "ok", "message": f"FinanceBro backend is healthy. DB: {db_status}"}

class TestData(BaseModel):
    name: str
    message: str

@app.post("/api/test-db")
def test_db(data: TestData):
    supabase = get_supabase()
    if not supabase:
        return {"status": "simulated_success", "data": data.dict(), "message": "Supabase credentials missing. Data received."}
    try:
        result = supabase.table("test_table").insert(data.dict()).execute()
        return {"status": "success", "data": result.data}
    except Exception as e:
        return {"status": "error", "message": f"Connected, but table error: {e}"}

from typing import List, Optional

class FinancialProfile(BaseModel):
    user_id: str = "demo_user"
    full_name: str
    age: int
    monthly_income: float
    monthly_expenses: float
    current_savings: float = 0
    total_debt: float = 0
    monthly_emi: float = 0
    total_investments: float = 0
    insurance_cover: float = 0
    goals: List[str]

@app.post("/api/profile")
def save_profile(profile: FinancialProfile):
    supabase = get_supabase()
    if not supabase:
        return {"status": "simulated_success", "data": profile.dict(), "message": "Profile saved locally (DB not configured)."}
    
    try:
        result = supabase.table("financial_profiles").upsert(profile.dict()).execute()
        return {"status": "success", "data": result.data}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/api/profile/{user_id}")
def get_profile(user_id: str):
    supabase = get_supabase()
    if not supabase:
        return {"status": "simulated_success", "data": {"user_id": user_id, "full_name": "Demo User", "age": 28, "monthly_income": 80000, "monthly_expenses": 45000, "current_savings": 100000, "total_debt": 500000, "monthly_emi": 15000, "total_investments": 200000, "insurance_cover": 5000000, "goals": ["Emergency Fund", "Retirement"]}}
        
    try:
        result = supabase.table("financial_profiles").select("*").eq("user_id", user_id).execute()
        return {"status": "success", "data": result.data[0] if result.data else None}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.post("/api/score/compute")
def compute_score(profile: FinancialProfile):
    # Emergency Fund Logic (Target: 6x expenses)
    eff_target = profile.monthly_expenses * 6
    eff_score = min(100, (profile.current_savings / eff_target) * 100) if eff_target > 0 else 100
    
    # Debt Health Logic (Target: EMI < 30% of income)
    emi_ratio = (profile.monthly_emi / profile.monthly_income) * 100 if profile.monthly_income > 0 else 100
    debt_score = 100 - min(100, emi_ratio * 2) if emi_ratio < 50 else 0
    if profile.total_debt == 0: debt_score = 100

    # Investment Ratio (Target: 20% of income invested)
    invested_monthly = profile.monthly_income - profile.monthly_expenses - profile.monthly_emi
    inv_ratio = (invested_monthly / profile.monthly_income) * 100 if profile.monthly_income > 0 else 0
    inv_score = min(100, (inv_ratio / 20) * 100) if inv_ratio > 0 else 0

    # Insurance Check (Target: Cover >= 10x Annual Income)
    annual_income = profile.monthly_income * 12
    ins_target = annual_income * 10
    ins_score = min(100, (profile.insurance_cover / ins_target) * 100) if ins_target > 0 else 100

    # Overall Score
    overall_score = int((eff_score * 0.3) + (debt_score * 0.2) + (inv_score * 0.3) + (ins_score * 0.2))

    return {
        "status": "success",
        "score": overall_score,
        "breakdown": {
            "emergency_preparedness": int(eff_score),
            "debt_health": int(debt_score),
            "investment_health": int(inv_score),
            "insurance_coverage": int(ins_score)
        },
        "insights": {
            "emergency_fund": f"You have {profile.current_savings}/{eff_target} saved for emergencies.",
            "debt": f"Your EMI is {emi_ratio:.1f}% of your income.",
            "insurance": f"You have {profile.insurance_cover/annual_income:.1f}x your annual income in coverage." if annual_income > 0 else "N/A"
        }
    }
