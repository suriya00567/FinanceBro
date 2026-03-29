import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ShieldCheck, TrendingUp, AlertTriangle, Coins, RefreshCcw } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api';

export default function ScoreDashboard() {
  const [data, setData] = useState({
    monthly_income: 100000,
    monthly_expenses: 50000,
    savings_balance: 150000,
    monthly_emi: 20000,
    monthly_investments: 15000,
    has_life_insurance: true,
    has_health_insurance: false,
  });

  const [scoreResult, setScoreResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchScore();
  }, [data]);

  const fetchScore = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/health-score`, data);
      if (res.data.status === 'success') {
        setScoreResult(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch score", error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = scoreResult ? [
    { subject: 'Emergency Fund', A: scoreResult.breakdown.emergency_fund.percentage, fullMark: 100 },
    { subject: 'Debt Health', A: scoreResult.breakdown.debt_health.percentage, fullMark: 100 },
    { subject: 'Investments', A: scoreResult.breakdown.investment_ratio.percentage, fullMark: 100 },
    { subject: 'Insurance', A: scoreResult.breakdown.insurance_coverage.percentage, fullMark: 100 },
  ] : [];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    setData({ ...data, [field]: Number(e.target.value) });
  };

  const toggleInsurance = (field: string) => {
    setData({ ...data, [field]: !data[field as keyof typeof data] });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]';
    if (score >= 60) return 'text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]';
    if (score >= 40) return 'text-orange-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.5)]';
    return 'text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
            Money Health Score
          </h1>
          <p className="text-slate-400 mt-2">Interactive AI analysis of your financial foundation.</p>
        </div>
        <button onClick={fetchScore} className="p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-slate-400 hover:text-white">
          <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          <span className="text-sm font-medium">Recalculate</span>
        </button>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column - Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-6 rounded-2xl space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Coins className="text-green-400 w-5 h-5" /> Financial Inputs
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Monthly Income (₹)</label>
                   <input 
                     type="number" 
                     value={data.monthly_income} 
                     onChange={(e) => handleSliderChange(e, 'monthly_income')} 
                     className="w-full bg-[#121214] border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-green-400 focus:border-green-500 outline-none transition-all"
                   />
                </div>
                <div>
                   <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Monthly Expenses (₹)</label>
                   <input 
                     type="number" 
                     value={data.monthly_expenses} 
                     onChange={(e) => handleSliderChange(e, 'monthly_expenses')} 
                     className="w-full bg-[#121214] border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-slate-300 focus:border-white/20 outline-none transition-all"
                   />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Monthly EMI (₹)</label>
                   <input 
                     type="number" 
                     value={data.monthly_emi} 
                     onChange={(e) => handleSliderChange(e, 'monthly_emi')} 
                     className="w-full bg-[#121214] border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-red-400 focus:border-red-500 outline-none transition-all"
                   />
                </div>
                <div>
                   <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Investments (SIP) (₹)</label>
                   <input 
                     type="number" 
                     value={data.monthly_investments} 
                     onChange={(e) => handleSliderChange(e, 'monthly_investments')} 
                     className="w-full bg-[#121214] border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-purple-400 focus:border-purple-500 outline-none transition-all"
                   />
                </div>
              </div>

              <div>
                 <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Total Emergency Savings (₹)</label>
                 <input 
                   type="number" 
                   value={data.savings_balance} 
                   onChange={(e) => handleSliderChange(e, 'savings_balance')} 
                   className="w-full bg-[#121214] border border-white/5 rounded-xl px-4 py-3 text-lg font-bold text-blue-400 focus:border-blue-500 outline-none transition-all"
                 />
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-3">
              <label className="text-sm text-slate-400 block mb-2">Insurance Coverage</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => toggleInsurance('has_health_insurance')}
                  className={`flex-1 py-2 px-4 rounded-xl flex items-center justify-center gap-2 border transition-all ${
                    data.has_health_insurance ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-[#121214] border-white/10 text-slate-400'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> Health
                </button>
                <button 
                  onClick={() => toggleInsurance('has_life_insurance')}
                  className={`flex-1 py-2 px-4 rounded-xl flex items-center justify-center gap-2 border transition-all ${
                    data.has_life_insurance ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-[#121214] border-white/10 text-slate-400'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> Life (Term)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Results */}
        <div className="lg:col-span-7 space-y-6">
          {scoreResult ? (
            <div className="grid grid-cols-1 gap-6">
              
              {/* Score Header */}
              <motion.div 
                key={scoreResult.score}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                
                <div className="text-center md:text-left z-10">
                  <h3 className="text-lg text-slate-400 font-medium">Your Financial Health</h3>
                  <div className="mt-4 flex items-baseline gap-2 justify-center md:justify-start">
                    <span className={`text-7xl font-extrabold tracking-tighter ${getScoreColor(scoreResult.score)} transition-colors duration-500`}>
                      {scoreResult.score}
                    </span>
                    <span className="text-2xl text-slate-500">/100</span>
                  </div>
                </div>

                <div className="flex-1 bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-white/10 z-10 w-full">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2">
                    <TrendingUp className="w-4 h-4 text-purple-400" /> AI Insight
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {scoreResult.insight}
                  </p>
                </div>
              </motion.div>

              {/* Radar Chart & Breakdown */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center min-h-[300px]">
                  <h4 className="text-sm font-semibold text-slate-400 mb-4 w-full text-left">Dimension Analysis</h4>
                  <div className="w-full flex-1 min-h-[250px] -ml-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Score" dataKey="A" stroke="#a855f7" strokeWidth={2} fill="#a855f7" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass p-6 rounded-2xl flex flex-col gap-4">
                  <h4 className="text-sm font-semibold text-slate-400 mb-2">Category Breakdown</h4>
                  
                  {Object.entries(scoreResult.breakdown).map(([key, value]: [string, any]) => (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="capitalize text-slate-300">{key.replace('_', ' ')}</span>
                        <span className={value.percentage >= 80 ? 'text-green-400' : value.percentage >= 50 ? 'text-yellow-400' : 'text-red-400'}>
                          {value.score} / {value.max}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full ${value.percentage >= 80 ? 'bg-green-400' : value.percentage >= 50 ? 'bg-yellow-400' : 'bg-red-400'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${value.percentage}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                  
                  {scoreResult.score < 50 && (
                    <div className="mt-auto bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
                      <p className="text-xs text-red-200">Your health score is critical. Focus heavily on clearing revolving debt and securing an emergency fund.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full w-full flex items-center justify-center glass rounded-2xl min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
