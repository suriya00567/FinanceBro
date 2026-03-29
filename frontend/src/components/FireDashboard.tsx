import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Flame, Landmark, TrendingUp, Calendar, Info, RefreshCw } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api';

export default function FireDashboard() {
  const [inputs, setInputs] = useState({
    current_age: 28,
    retirement_age: 45,
    monthly_income: 100000,
    monthly_expenses: 50000,
    current_savings: 500000,
    expected_return_pct: 12.0,
    inflation_pct: 6.0
  });

  const [fireData, setFireData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchFirePlan = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/fire-plan`, inputs);
      if (res.data.status === 'success') {
        setFireData(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch FIRE plan", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFirePlan();
  }, [inputs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    setInputs({ ...inputs, [field]: Number(e.target.value) });
  };

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${val.toLocaleString()}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <header className="border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent flex items-center gap-3">
            <Flame className="text-orange-500 w-10 h-10 fill-orange-500/20" /> FIRE Path Planner
          </h1>
          <p className="text-slate-400 mt-2">Financial Independence, Retire Early - Your custom roadmap.</p>
        </div>
        <button onClick={fetchFirePlan} className="p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-slate-400 hover:text-white">
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          <span className="text-sm font-medium text-slate-300">Update Plan</span>
        </button>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-6 rounded-2xl space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Landmark className="text-orange-400 w-5 h-5" /> Retirement Settings
            </h3>
            
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Current Age</label>
                  <input type="number" value={inputs.current_age} onChange={(e) => handleInputChange(e, 'current_age')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-orange-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Retired Age</label>
                  <input type="number" value={inputs.retirement_age} onChange={(e) => handleInputChange(e, 'retirement_age')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-orange-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-2">Financial Monthlys</label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Income (₹)</label>
                    <input 
                      type="number" 
                      value={inputs.monthly_income} 
                      onChange={(e) => handleInputChange(e, 'monthly_income')} 
                      className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm focus:border-green-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Expenses (₹)</label>
                    <input 
                      type="number" 
                      value={inputs.monthly_expenses} 
                      onChange={(e) => handleInputChange(e, 'monthly_expenses')} 
                      className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm focus:border-red-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1 block">Existing Savings (₹)</label>
                <input type="number" value={inputs.current_savings} onChange={(e) => handleInputChange(e, 'current_savings')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-orange-500 outline-none" />
              </div>

              <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1">Returns (%) <Info className="w-3 h-3 text-slate-500" /></label>
                  <input type="number" value={inputs.expected_return_pct} onChange={(e) => handleInputChange(e, 'expected_return_pct')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-orange-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1">Inflation (%) <Info className="w-3 h-3 text-slate-500" /></label>
                  <input type="number" value={inputs.inflation_pct} onChange={(e) => handleInputChange(e, 'inflation_pct')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-orange-500 outline-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Projections */}
        <div className="lg:col-span-8 space-y-6">
          {fireData ? (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="glass p-6 rounded-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Landmark className="w-12 h-12" /></div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase">Retirement Corpus</h4>
                  <p className="text-3xl font-bold mt-2 text-orange-400">{formatCurrency(fireData.corpus_needed)}</p>
                  <p className="text-[10px] text-slate-500 mt-2">Target in {fireData.years_to_retirement} years</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="glass p-6 rounded-2xl relative overflow-hidden ring-1 ring-orange-500/30"
                >
                  <div className="absolute top-0 right-0 p-2 opacity-10"><TrendingUp className="w-12 h-12 text-orange-400" /></div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase">Required Monthly SIP</h4>
                  <p className="text-3xl font-bold mt-2 text-white">₹{fireData.monthly_sip_required.toLocaleString()}</p>
                  <p className="text-[10px] text-orange-400/80 mt-2 font-medium">Auto-invest to hit target</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="glass p-6 rounded-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Calendar className="w-12 h-12" /></div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase">Post-FIRE Expense</h4>
                  <p className="text-3xl font-bold mt-2 text-slate-300">₹{fireData.future_monthly_expenses.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500 mt-2">Inflation adjusted monthly</p>
                </motion.div>
              </div>

              {/* AI Insight Section */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-orange-500/10 border border-orange-500/20 p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6"
              >
                <div className="bg-orange-500/20 p-4 rounded-xl">
                  <Flame className="w-8 h-8 text-orange-500" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-orange-400 uppercase tracking-widest mb-1">AI Strategic Advice</h4>
                  <p className="text-slate-200 leading-relaxed font-medium capitalize-first">
                    {fireData.ai_insight || "Analyzing your path to financial freedom..."}
                  </p>
                </div>
              </motion.div>

              {/* Chart */}
              <div className="glass p-8 rounded-2xl h-[400px]">
                <h4 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Wealth Projection Curve</h4>
                <div className="w-full h-full">
                  <ResponsiveContainer width="100%" height="90%">
                    <AreaChart data={fireData.projection_curve}>
                      <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="age" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#121214', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        formatter={(value: any) => [`₹${(Number(value)/100000).toFixed(1)} L`, 'Wealth']}
                        labelFormatter={(label) => `Age: ${label}`}
                      />
                      <Area type="monotone" dataKey="balance" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center glass rounded-2xl h-[500px]">
               <RefreshCw className="w-10 h-10 animate-spin text-orange-500" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
