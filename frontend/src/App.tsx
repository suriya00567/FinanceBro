import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, ActivitySquare, Flame, Zap, 
  IndianRupee, ShieldCheck, Sparkles, UserCircle
} from 'lucide-react';
import axios from 'axios';
import { Routes, Route, useNavigate } from 'react-router-dom';
import ProfileForm from './components/ProfileForm';
import ScoreDashboard from './components/ScoreDashboard';
import FireDashboard from './components/FireDashboard';
import PortfolioXRay from './components/PortfolioXRay';
import TaxAdvisor from './components/TaxAdvisor';
import AuthPage from './components/AuthPage';
import { supabase } from './supabaseClient';

const API_URL = 'http://localhost:8001/api';

function Dashboard() {
  const [health, setHealth] = useState<{ status: string; message: string } | null>(null);
  const navigate = useNavigate();

  const checkHealth = async () => {
    try {
      const res = await axios.get(`${API_URL}/health`);
      setHealth(res.data);
    } catch (error) {
      setHealth({ status: 'error', message: 'Offline' });
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const MODULES = [
    { 
      title: "Money Health Score", 
      desc: "Get a 360° diagnostic of your current financial foundation.", 
      icon: <ActivitySquare className="w-6 h-6 text-purple-400" />,
      path: "/score",
      color: "from-purple-500/10 to-purple-600/5",
      border: "border-purple-500/20"
    },
    { 
      title: "FIRE Path Planner", 
      desc: "Inflation-adjusted roadmap to financial independence.", 
      icon: <Flame className="w-6 h-6 text-orange-400" />,
      path: "/fire",
      color: "from-orange-500/10 to-orange-600/5",
      border: "border-orange-500/20"
    },
    { 
      title: "Portfolio X-Ray", 
      desc: "Instant reconstruction and risk diagnostic of your assets.", 
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      path: "/portfolio",
      color: "from-blue-500/10 to-blue-600/5",
      border: "border-blue-500/20"
    },
    { 
      title: "Tax Optimization", 
      desc: "Old vs New regime advisor for maximum in-hand salary.", 
      icon: <IndianRupee className="w-6 h-6 text-emerald-400" />,
      path: "/tax",
      color: "from-emerald-500/10 to-emerald-600/5",
      border: "border-emerald-500/20"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-1000">
      {/* Premium Hero Section */}
      <section className="relative h-[300px] rounded-[2.5rem] overflow-hidden flex items-center p-12 glass border border-white/5 shadow-2xl">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-green-500/10 via-purple-500/10 to-transparent blur-3xl -mr-64 -mt-64" />
         
         <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest">
               <Sparkles className="w-3 h-3" /> AI Mentor Active
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight text-white">
               Welcome back, <br/>
               <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">Investor</span>
            </h1>
            <p className="text-slate-400 text-lg">Your financial roadmap is ready. What would you like to build today?</p>
            <div className="pt-4 flex items-center gap-6">
               <button onClick={() => navigate('/onboarding')} className="bg-white text-black px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-white/5">
                 Optimize DNA
               </button>
               <div className="flex items-center gap-3 text-sm text-slate-500 border-l border-white/10 pl-6">
                 <div className={`w-2 h-2 rounded-full ${health?.status === 'ok' ? 'bg-green-500' : 'bg-red-500'}`} />
                 System {health?.status === 'ok' ? 'Live' : 'Maintenance'}
               </div>
            </div>
         </div>

         {/* Right-side decorative elements */}
         <div className="hidden md:flex flex-1 justify-end opacity-20 hover:opacity-100 transition-opacity duration-700">
            <div className="grid grid-cols-2 gap-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-16 h-16 rounded-2xl border border-white/10 glass" />
               ))}
            </div>
         </div>
      </section>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODULES.map((mod, i) => (
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            key={i}
            onClick={() => navigate(mod.path)}
            className={`glass p-8 rounded-[2rem] text-left border ${mod.border} bg-gradient-to-br ${mod.color} flex flex-col h-full group transition-all duration-300 relative`}
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-all">
               {mod.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{mod.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">{mod.desc}</p>
            <div className="mt-auto flex items-center gap-2 text-white/50 group-hover:text-white text-sm font-semibold transition-colors">
               Launch Module <ArrowRight className="w-4 h-4" />
            </div>
          </motion.button>
        ))}
      </div>

      <footer className="pt-12 border-t border-white/5 flex justify-between items-center text-slate-500 text-xs uppercase tracking-widest font-medium">
         <span>© 2026 FinanceBro AI Systems</span>
         <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-white cursor-pointer transition-colors">Support</span>
         </div>
      </footer>
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f8fafc] font-sans selection:bg-purple-500/30 overflow-x-hidden relative">
      {/* Dynamic Navigation - Only show if LOGGED IN */}
      {session && (
        <nav className="max-w-6xl mx-auto flex justify-between items-center py-8 px-12 relative z-50">
           <div onClick={() => navigate('/dashboard')} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                 <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter hover:text-blue-400 transition-colors uppercase italic">FINANCEBRO</span>
           </div>
           
           <div className="flex items-center gap-6 glass px-6 py-2 rounded-2xl border border-white/5 shadow-xl">
              <button 
                onClick={() => navigate('/dashboard')} 
                className={`text-xs font-black uppercase tracking-widest transition-all ${window.location.pathname === '/dashboard' ? 'text-blue-400' : 'text-slate-500 hover:text-white'}`}
              >
                Dashboard
              </button>
              <div className="h-4 w-[1px] bg-white/10" />
              <button 
                onClick={() => navigate('/onboarding')} 
                className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all"
              >
                DNA
              </button>
              <div className="h-4 w-[1px] bg-white/10" />
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 group text-xs font-bold text-red-400/80 hover:text-red-400 transition-all pl-2"
              >
                <UserCircle className="w-4 h-4" /> 
                <span className="uppercase tracking-tighter">Exit</span>
              </button>
           </div>
        </nav>
      )}

      <div className={session ? "px-12 pt-4" : ""}>
        <Routes>
          <Route path="/" element={<AuthPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/onboarding" element={<ProfileForm />} />
          <Route path="/score" element={<ScoreDashboard />} />
          <Route path="/fire" element={<FireDashboard />} />
          <Route path="/portfolio" element={<PortfolioXRay />} />
          <Route path="/tax" element={<TaxAdvisor />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;
