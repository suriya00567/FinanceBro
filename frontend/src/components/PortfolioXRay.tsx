import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { LayoutGrid, PieChart as PieIcon, AlertCircle, CheckCircle2, Info, Plus, Trash2, Zap } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api';

const COLORS = ['#4ade80', '#a855f7', '#fbbf24', '#f87171', '#38bdf8'];
const CATEGORIES = ["Equity", "Debt", "Gold", "Real Estate", "Cash"];

export default function PortfolioXRay() {
  const [items, setItems] = useState([
    { name: 'Nifty 50 Index Fund', category: 'Equity', amount: 500000 },
    { name: 'Fixed Deposit', category: 'Debt', amount: 300000 },
    { name: 'Physical Gold', category: 'Gold', amount: 50000 },
    { name: 'HDFC Savings', category: 'Cash', amount: 150000 },
  ]);

  const [analysis, setAnalysis] = useState<any>(null);

  const fetchAnalysis = async () => {
    try {
      const res = await axios.post(`${API_URL}/portfolio-xray`, { items });
      if (res.data.status === 'success') {
        setAnalysis(res.data.data);
      }
    } catch (error) {
      console.error("X-Ray Failed", error);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, [items]);

  const addItem = () => {
    setItems([...items, { name: 'New Asset', category: 'Equity', amount: 0 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    (newItems[index] as any)[field] = field === 'amount' ? Number(value) : value;
    setItems(newItems);
  };

  const chartData = analysis ? Object.entries(analysis.allocation_percentage).map(([name, value]) => ({
    name, value
  })).filter(d => (d.value as number) > 0) : [];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      <header className="border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent flex items-center gap-3">
            <Zap className="text-blue-500 w-10 h-10 fill-blue-500/20" /> Portfolio X-Ray
          </h1>
          <p className="text-slate-400 mt-2">Instant reconstruction and diagnostic of your entire net worth.</p>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Asset List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass rounded-2xl overflow-hidden">
            <div className="bg-white/5 p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-semibold flex items-center gap-2 text-slate-200">
                <LayoutGrid className="w-4 h-4" /> Asset Breakdown
              </h3>
              <button onClick={addItem} className="text-xs bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 px-3 py-1 transparent-white border border-blue-500/30 rounded-lg flex items-center gap-1 transition-all">
                <Plus className="w-3 h-3" /> Add Asset
              </button>
            </div>
            
            <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
              <AnimatePresence>
                {items.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex gap-3 items-center group"
                  >
                    <input 
                      value={item.name} 
                      onChange={(e) => updateItem(idx, 'name', e.target.value)}
                      className="flex-1 bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm focus:border-blue-500 outline-none transition-all"
                    />
                    <select 
                      value={item.category} 
                      onChange={(e) => updateItem(idx, 'category', e.target.value)}
                      className="w-32 bg-[#121214] border border-white/5 rounded-lg px-2 py-2 text-xs focus:border-blue-500 outline-none"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <div className="relative w-36">
                      <span className="absolute left-3 top-2 text-slate-500 text-xs">₹</span>
                      <input 
                        type="number"
                        value={item.amount} 
                        onChange={(e) => updateItem(idx, 'amount', e.target.value)}
                        className="w-full bg-[#121214] border border-white/5 rounded-lg pl-6 pr-3 py-2 text-sm focus:border-blue-500 outline-none"
                      />
                    </div>
                    <button onClick={() => removeItem(idx)} className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Diagnostic Results */}
        <div className="lg:col-span-5 space-y-6">
          {analysis ? (
            <>
              <div className="glass p-6 rounded-2xl flex items-center justify-between relative overflow-hidden ring-1 ring-blue-500/20">
                <div className="z-10">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Total Net Worth</h4>
                  <p className="text-3xl font-bold mt-2 text-white">₹{analysis.total_value.toLocaleString()}</p>
                </div>
                <PieIcon className="w-12 h-12 text-blue-500/20 absolute -right-2 top-2" />
              </div>

              <div className="glass p-6 rounded-2xl space-y-4">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" /> AI Insights & Drips
                </h4>
                <div className="space-y-3">
                  {analysis.insights.map((insight: any, i: number) => (
                    <div key={i} className={`p-3 rounded-xl border flex items-start gap-3 ${
                      insight.type === 'warning' ? 'bg-red-500/5 border-red-500/20 text-red-200' : 
                      insight.type === 'tip' ? 'bg-blue-500/5 border-blue-500/20 text-blue-200' : 
                      'bg-purple-500/5 border-purple-500/20 text-purple-200'
                    }`}>
                      {insight.type === 'warning' ? <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" /> : <Info className="w-5 h-5 shrink-0 mt-0.5" />}
                      <p className="text-xs leading-relaxed">{insight.message}</p>
                    </div>
                  ))}
                  {analysis.insights.length === 0 && (
                    <div className="bg-green-500/5 border border-green-500/20 p-4 rounded-xl flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <p className="text-xs text-green-200">Portfolio is perfectly balanced for a moderate risk profile.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="glass p-6 rounded-2xl h-[300px]">
                <h4 className="text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wider">Asset Allocation</h4>
                <div className="w-full h-full flex items-center justify-center">
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#121214', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          labelStyle={{ display: 'none' }}
                        />
                        <Legend iconType="circle" />
                      </PieChart>
                   </ResponsiveContainer>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full w-full flex items-center justify-center glass rounded-2xl min-h-[400px]">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
