# FinanceBro: AI-Powered Personal Finance Mentor 🚀

> **Turning Confused Savers into Confident Investors**

FinanceBro is a high-impact AI decision engine designed to make elite financial planning accessible. While 95% of Indians lack a financial plan and human advisors charge ₹25,000+, FinanceBro provides instant, data-driven mentorship for free.

---

## 🛑 Problem Statement
The "Financial Literacy Gap" in India is massive. 
- **High Advisory Costs**: Human planners serve only HNIs ($1M+ net worth).
- **Confusion**: Complex tax regimes (Old vs New) and 2,500+ Mutual Fund schemes lead to "Paralysis by Analysis."
- **Lack of Pathing**: Most savers don't know their "FIRE Number" (how much is enough to retire).

## 💡 Solution Approach
FinanceBro solves this with a **Modular AI Decision Engine** that provides:
1.  **Money Health Score**: A diagnostic scan of your current financial foundation.
2.  **FIRE Path Planner**: A mathematical roadmap to financial independence.
3.  **Portfolio X-Ray**: Instant risk & diversification analysis of your assets.
4.  **Tax Optimization**: A FY 2024-25 compliant advisor to maximize in-hand salary.

---

## 🛠️ Tech Stack & Architecture

### **Frontend (The Experience Layer)**
- **React 19 + TypeScript**: Type-safe, high-performance UI components.
- **Tailwind CSS v4**: modern, utility-first styling with high-performance CSS variables.
- **Framer Motion**: Smooth, premium glassmorphism animations and transitions.
- **Recharts**: Sophisticated data visualization (Radar, Area, Bar, and Pie charts).
- **Lucide React**: Integrated iconography for a premium dashboard feel.

### **Backend (The Intelligence Layer)**
- **FastAPI (Python)**: High-speed, asynchronous API endpoints.
- **Pydantic**: Robust data validation and modeling.
- **Custom Engines**:
    - `score_engine.py`: Rule-based diagnostic logic for financial health.
    - `fire_engine.py`: Inflation-adjusted retirement trajectory math.
    - `portfolio_engine.py`: Allocation-based diversification diagnostics.
    - `tax_engine.py`: FY 2024-25 Indian Tax Slab logic.
- **Supabase / PostgREST**: Scalable PostgreSQL database layer for user profile persistence.

---

## 📦 Project Modules

### **Module 1: Onboarding & Financial DNA**
A multi-step, animated wizard to capture user income, expenses, and core financial goals. It builds the primary "Financial DNA" used by all other engines.

### **Module 2: Money Health Score**
Evaluates 4 critical dimensions: Emergency Fund, Debt Health, Investment Ratio, and Insurance Coverage. It provides a score out of 100 with actionable AI insights.

### **Module 3: FIRE Path Planner**
Calculates the "Financial Independence, Retire Early" target. It handles Indian inflation (6%) and expected market returns (12%) to provide a required monthly SIP target and a 30-year wealth projection curve.

### **Module 4: Portfolio X-Ray**
A diagnostic tool that analyzes existing assets. It identifies "Cash Drag," over-exposure to a single asset class, and suggests hedging with gold or debt for better stability.

### **Module 5: Tax Optimization Advisor**
Specifically built for the Indian FY 2024-25 budget. It compares Old vs New regimes in real-time and identifies missing tax-saving opportunities in sections like 80C and 80CCD.

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.9+
- Node.js 18+

### 2. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Navigate to `http://localhost:5173` to experience the mentor.

---

## 📈 Impact & Vision
FinanceBro isn't just a calculator; it's a **Decision Engine**. By democratizing complex financial math, we empower a new generation of Indian investors to retire early and live with complete financial security.

**Project Status**: 🚀 Fully Functional (Modules 0-5 Implemented)
**Developer**: Built with Antigravity AI
