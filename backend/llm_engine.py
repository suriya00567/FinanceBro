import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Set up Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-1.5-flash')
else:
    model = None

def get_ai_insight(engine_name: str, data: dict) -> str:
    """Gets AI advice from Gemini based on engine results."""
    if not model:
        return "AI analysis unavailable (API key missing). Please check your backend .env file."

    prompt = f"""
    You are 'FinanceBro', a high-impact financial advisor for the Indian market.
    Analyze the following results from the {engine_name} and provide 2-3 sentences of sharp, actionable advice.
    Keep it punchy, semi-casual but professional, and focus on wealth building.
    
    Data/Results:
    {data}
    
    Advice:
    """
    
    try:
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        return f"AI Insight (fallback): {data.get('insight', 'Build your wealth with smart decisions!')}. (AI Error: {str(e)})"
