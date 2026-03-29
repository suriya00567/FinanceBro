import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Info, Calculator, IndianRupee, RefreshCw } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api';

export default function TaxAdvisor() {
  const [inputs, setInputs] = useState({
    annual_salary: 1200000,
    investments_80c: 150000,
    nps_80ccd: 50000,
    medical_insurance: 25000,
    hra_exemption: 0,
    standard_deduction: 75000
  });

  const [taxData, setTaxData] = useState<any>(null);

  const fetchTaxAdvice = async () => {
    try {
      const res = await axios.post(`${API_URL}/tax-advisor`, inputs);
      if (res.data.status === 'success') {
        setTaxData(res.data.data);
      }
    } catch (error) {
      console.error("Tax Advice Failed", error);
    }
  };

  useEffect(() => {
    fetchTaxAdvice();
  }, [inputs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    setInputs({ ...inputs, [field]: Number(e.target.value) });
  };

  const chartData = taxData ? [
    { name: 'Old Regime', tax: taxData.old_tax },
    { name: 'New Regime', tax: taxData.new_tax }
  ] : [];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      <header className="border-b border-white/10 pb-6">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent flex items-center gap-3">
          <Calculator className="text-emerald-500 w-10 h-10" /> Tax Optimization Advisor
        </h1>
        <p className="text-slate-400 mt-2">Old vs. New Regime? Maximize your in-hand salary for FY 2024-25.</p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Salary & Deductions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-6 rounded-2xl space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2 text-emerald-400">
              <IndianRupee className="w-5 h-5" /> Income Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Annual Gross Salary (₹)</label>
                <input type="number" value={inputs.annual_salary} onChange={(e) => handleInputChange(e, 'annual_salary')} className="w-full bg-[#121214] border border-white/10 rounded-lg px-4 py-3 text-lg font-bold text-white focus:border-emerald-500 outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 block">Section 80C</label>
                  <input type="number" value={inputs.investments_80c} onChange={(e) => handleInputChange(e, 'investments_80c')} className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm" placeholder="Max 1.5L" />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 block">NPS 80CCD</label>
                  <input type="number" value={inputs.nps_80ccd} onChange={(e) => handleInputChange(e, 'nps_80ccd')} className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm" placeholder="Max 50k" />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 block">HRA Exemption</label>
                <input type="number" value={inputs.hra_exemption} onChange={(e) => handleInputChange(e, 'hra_exemption')} className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm" />
              </div>
              
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 block">Med Insurance (80D)</label>
                <input type="number" value={inputs.medical_insurance} onChange={(e) => handleInputChange(e, 'medical_insurance')} className="w-full bg-[#121214] border border-white/5 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-6">
          {taxData ? (
            <>
              <div className="flex gap-6 overflow-x-auto pb-2">
                 <div className="glass p-6 rounded-2xl flex-1 min-w-[200px] border-l-4 border-emerald-500 bg-emerald-500/5">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase">Recommended</h4>
                    <p className="text-3xl font-bold mt-2">{taxData.recommended_regime} Regime</p>
                    <div className="mt-4 flex items-center gap-2 text-emerald-400 font-mono text-sm">
                      <TrendingUp className="w-4 h-4" /> Save ₹{taxData.savings.toLocaleString()} / year
                    </div>
                 </div>
                 <div className="glass p-6 rounded-2xl flex-1 min-w-[200px]">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase">Old Regime Tax</h4>
                    <p className="text-2xl font-bold mt-2 text-slate-300">₹{taxData.old_tax.toLocaleString()}</p>
                 </div>
                 <div className="glass p-6 rounded-2xl flex-1 min-w-[200px]">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase">New Regime Tax</h4>
                    <p className="text-2xl font-bold mt-2 text-slate-300">₹{taxData.new_tax.toLocaleString()}</p>
                 </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div className="glass p-6 rounded-2xl h-[300px]">
                    <h4 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Comparison Chart</h4>
                    <ResponsiveContainer width="100%" height="90%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" stroke="#475569" fontSize={11} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip cursor={{fill: 'rgba(255,255,255,0.02)'}} contentStyle={{backgroundColor: '#121214', border: '1px solid rgba(255,255,255,0.1)'}} />
                        <Bar dataKey="tax" radius={[8, 8, 0, 0]} barSize={50}>
                           {chartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.name.includes(taxData.recommended_regime) ? '#10b981' : '#475569'} />
                           ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                 </div>

                 <div className="glass p-6 rounded-2xl space-y-4">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                       <Calculator className="w-4 h-4 text-emerald-400" /> Suggestions
                    </h4>
                    <div className="space-y-3">
                       {taxData.suggestions.map((msg: string, i: number) => (
                         <div key={i} className="bg-emerald-500/5 border border-emerald-500/20 p-3 rounded-xl flex items-start gap-3">
                            <Info className="w-4 h-4 text-emerald-400 mt-0.5" />
                            <p className="text-xs text-emerald-200 leading-relaxed">{msg}</p>
                         </div>
                       ))}
                       {taxData.suggestions.length === 0 && (
                         <div className="text-slate-400 text-xs italic">All relevant deductions optimized!</div>
                       )}
                    </div>
                 </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center glass rounded-2xl min-h-[400px]">
               <RefreshCw className="w-10 h-10 animate-spin text-emerald-500" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
