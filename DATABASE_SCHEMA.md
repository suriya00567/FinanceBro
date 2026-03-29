# FinanceBro: Database Schema Design 📊

This document outlines the relational structure of the **FinanceBro AI Mentor** ecosystem. It is designed for high-performance financial diagnostics and multi-module persistence.

## 🏗️ Visual Mermaid Diagram

```mermaid
erDiagram
    USERS ||--o| USER_DNA : "defines"
    USERS ||--o{ PORTFOLIOS : "manages"
    USERS ||--o{ TAX_PROFILES : "optimizes"
    USERS ||--o{ FIRE_PLANS : "projects"

    USERS {
        uuid id PK
        string email
        timestamp created_at
        timestamp last_login
    }

    USER_DNA {
        uuid id PK
        uuid user_id FK
        string full_name
        integer age
        float monthly_income
        float monthly_expenses
        float emergency_savings
        float total_insurance
        string ambitions
        timestamp updated_at
    }

    PORTFOLIOS {
        uuid id PK
        uuid user_id FK
        float equity_val
        float debt_val
        float gold_val
        float cash_val
        float real_estate_val
        float monthly_sip
        timestamp entry_date
    }

    TAX_PROFILES {
        uuid id PK
        uuid user_id FK
        float annual_gross
        float hba_interest
        float section_80c
        float nps_80ccd
        float standard_deduction
        string recommended_regime
    }

    FIRE_PLANS {
        uuid id PK
        uuid user_id FK
        integer retirement_age
        float target_corpus
        float expected_return
        float inflation_rate
        float monthly_sip_required
    }
```

---

## 🔑 Key Relationships & Logic

1.  **Central Auth**: `USERS` is the master table managed by **Supabase Auth**. All other tables use `user_id` as a Foreign Key to ensure data privacy.
2.  **DNA Synchronization**: The `USER_DNA` table serves as the "source of truth" for basic calculations across all modules.
3.  **Module Isolation**: Each module (FIRE, Portfolio, Tax) has its own table to allow independent recalculation without affecting the core profile.
4.  **Time Series**: All tables include timestamps to allow for future "Financial Progress" charts and historical wealth tracking.

---

## 🚀 How to deploy on Supabase
Copy the following SQL into the **Supabase SQL Editor**:

```sql
-- Profiles table linked to Supabase Auth
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  age INTEGER,
  monthly_income NUMERIC,
  monthly_expenses NUMERIC,
  current_savings NUMERIC,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Row Level Security (RLS) - Users can only see their own data
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
```
