import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Activity, Send, CheckCircle2, 
  ChevronRight, Loader2, Landmark
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8001/api';

type ProfileFormData = {
  full_name: string;
  age: number;
  monthly_income: number;
  monthly_expenses: number;
  current_savings: number;
  total_debt: number;
  monthly_emi: number;
  total_investments: number;
  insurance_cover: number;
  tax_investments_80c: number;
  nps_80ccd: number;
  goals: string[];
};

const GOAL_OPTIONS = [
  "FIRE (Financial Independence)",
  "Emergency Fund Setup",
  "Tax Optimization",
  "Debt Free Journey",
  "Wealth Generation",
  "Asset Protection"
];

export default function ProfileForm() {
  const { register, handleSubmit, watch, setValue } = useForm<ProfileFormData>({
    defaultValues: { goals: [], age: 25, tax_investments_80c: 0, nps_80ccd: 0 }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const goals = watch('goals') || [];

  const toggleGoal = (goal: string) => {
    if (goals.includes(goal)) {
      setValue('goals', goals.filter(g => g !== goal));
    } else {
      if (goals.length < 3) setValue('goals', [...goals, goal]);
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/profile`, data);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
       console.error(error);
       alert('Failed to save profile.');
    } finally {
       setIsSubmitting(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  if (success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass p-12 rounded-[2.5rem] text-center max-w-md w-full border border-green-500/20 shadow-2xl">
          <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">DNA OPTIMIZED</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">System has successfully integrated your financial profile. Redirecting to your command center...</p>
          <Loader2 className="w-8 h-8 animate-spin text-green-500 mx-auto" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-12 pb-20">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">
          Stage 01 — Profile Personalization
        </div>
        <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-none italic">
          Optimize Your <br/> <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Financial DNA</span>
        </h1>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden max-w-xs mx-auto mt-8 border border-white/5">
           <motion.div initial={{ width: 0 }} animate={{ width: `${(currentStep/3)*100}%` }} className="h-full bg-gradient-to-r from-blue-500 to-purple-600" />
        </div>
      </header>

      <div className="relative">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl space-y-8">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <User className="text-blue-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">Identity & Reach</h3>
                    <p className="text-sm text-slate-500">Core metrics for mentorship context.</p>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Full Legal Name</label>
                    <input {...register("full_name", { required: true })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none transition-all hover:bg-white/10" placeholder="e.g. Rahul Sharma" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Current Age</label>
                    <input type="number" {...register("age", { required: true })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none transition-all hover:bg-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Monthly In-Hand Income (₹)</label>
                    <input type="number" {...register("monthly_income", { required: true })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none transition-all hover:bg-white/10 text-green-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Monthly Mandatory Expenses (₹)</label>
                    <input type="number" {...register("monthly_expenses", { required: true })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none transition-all hover:bg-white/10 text-red-300" />
                  </div>
               </div>

               <button onClick={nextStep} className="w-full bg-white text-black py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:scale-[1.02] transition-all active:scale-95 shadow-xl shadow-white/5 flex items-center justify-center gap-3">
                  Continue Operation <ChevronRight className="w-4 h-4" />
               </button>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl space-y-8">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <Landmark className="text-purple-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">Financial Assets & Debt</h3>
                    <p className="text-sm text-slate-500">Balance sheet depth diagnostic.</p>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Current Total Savings (₹)</label>
                    <input type="number" {...register("current_savings")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-purple-500 outline-none transition-all hover:bg-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Total Outstanding Debt (₹)</label>
                    <input type="number" {...register("total_debt")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-red-500 outline-none transition-all hover:bg-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Total Monthly EMI (₹)</label>
                    <input type="number" {...register("monthly_emi")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-purple-500 outline-none transition-all hover:bg-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Total Market Investments (₹)</label>
                    <input type="number" {...register("total_investments")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-400 outline-none transition-all hover:bg-white/10" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Total Insurance Cover (Life + Health) (₹)</label>
                    <input type="number" {...register("insurance_cover")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-purple-500 outline-none transition-all hover:bg-white/10" />
                  </div>
               </div>

               <div className="flex gap-4 pt-2">
                  <button onClick={prevStep} className="px-8 py-5 border border-white/10 rounded-[2rem] font-bold text-slate-500 hover:text-white transition-all">Previous</button>
                  <button onClick={nextStep} className="flex-1 bg-white text-black py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:scale-[1.02] transition-all active:scale-95 shadow-xl shadow-white/5 flex items-center justify-center gap-3">
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl space-y-8">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Activity className="text-emerald-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">Tax & Future Ambition</h3>
                    <p className="text-sm text-slate-500">Optimization goals for the AI mentor.</p>
                  </div>
               </div>
               
               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1 text-[8px]">80C Investments (₹)</label>
                        <input type="number" {...register("tax_investments_80c")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm font-bold focus:border-emerald-500 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1 text-[8px]">NPS 80CCD (₹)</label>
                        <input type="number" {...register("nps_80ccd")} className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm font-bold focus:border-emerald-500 outline-none" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Primary Ambitions (Max 3)</label>
                    <div className="grid grid-cols-2 gap-3">
                      {GOAL_OPTIONS.map(goal => {
                        const isSelected = goals.includes(goal);
                        return (
                          <button key={goal} type="button" onClick={() => toggleGoal(goal)} className={`p-4 text-left border rounded-2xl transition-all ${isSelected ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300 shadow-lg shadow-emerald-500/10' : 'border-white/5 bg-white/5 text-slate-500 hover:border-white/20'}`}>
                            <span className="text-[10px] font-bold uppercase tracking-tight">{goal}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
               </div>

               <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="px-8 py-5 border border-white/10 rounded-[2rem] font-bold text-slate-500 hover:text-white transition-all">Previous</button>
                  <form onSubmit={handleSubmit(onSubmit)} className="flex-1">
                    <button type="submit" disabled={isSubmitting || goals.length === 0} className="w-full bg-gradient-to-r from-green-500 to-emerald-700 text-white py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:opacity-90 transition-all flex items-center justify-center gap-2">
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-4 h-4" /> Initialize DNA</>}
                    </button>
                  </form>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
