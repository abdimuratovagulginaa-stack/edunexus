
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation, useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { 
  Settings, 
  User as UserIcon, 
  LogOut, 
  Moon, 
  Sun, 
  CreditCard,
  MessageSquare,
  BookOpen,
  ChevronRight,
  Send,
  Loader2,
  Mic,
  MicOff,
  FileText,
  X,
  Volume2,
  Sparkles,
  Zap,
  Download,
  CheckCircle,
  BrainCircuit,
  History as HistoryIcon,
  Home,
  BarChart2,
  Phone,
  Lock,
  Eye,
  GraduationCap,
  Users,
  Search,
  Trophy,
  ArrowRight,
  Edit2,
  Sprout,
  Crown,
  AlertCircle
} from 'lucide-react';
import { User, Subject, Level, Message } from './types';
import { SUBJECTS, LEVELS, getIcon, PSYCH_QUESTIONS } from './constants';
import { generateResponse, decodeBase64, decodeAudioData, generatePsychAnalysis } from './geminiService';
import RobotAvatar from './RobotAvatar';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

// --- Contexts ---
const AuthContext = createContext<{
  user: User | null;
  login: (phone: string, pass: string) => { success: boolean; message: string };
  register: (u: any) => { success: boolean; message: string };
  logout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
} | null>(null);

const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext must be used within provider");
  return ctx;
};

// --- Bottom Navigation (Responsive & Universal) ---
const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  if (!user) return null;

  const navItems = [
    { label: 'ASOSIY', icon: Home, path: '/' },
    { label: 'REYTING', icon: BarChart2, path: '/rating' },
    { label: 'PROFIL', icon: UserIcon, path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] flex justify-center pb-4 md:pb-8 px-4 pointer-events-none">
      <div className="w-full max-w-lg bg-white/80 dark:bg-slate-900/90 backdrop-blur-2xl border border-slate-200 dark:border-white/5 px-2 py-1 flex justify-around items-end shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[35px] pointer-events-auto transition-all duration-500">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1.5 group relative py-3 min-w-[80px] md:min-w-[100px] transition-all"
            >
              {isActive && (
                <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-14 h-[3px] bg-indigo-600 dark:bg-indigo-500 rounded-full shadow-[0_0_15px_#6366f1]" />
              )}
              
              <div className="relative">
                {isActive && (
                   <div className="absolute inset-0 bg-indigo-500/20 blur-xl scale-150 animate-pulse" />
                )}
                <item.icon 
                  size={24} 
                  className={`relative z-10 transition-all duration-300 ${isActive ? 'text-indigo-600 dark:text-indigo-400 scale-110' : 'text-slate-400 dark:text-slate-500'}`} 
                />
              </div>

              <span 
                className={`text-[10px] font-black tracking-[0.15em] transition-all duration-300 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const AuthProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const login = (phone: string, pass: string) => {
    const usersJson = localStorage.getItem('app_users');
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];
    
    const foundUser = users.find(u => u.phone === phone && u.password === pass);
    
    if (foundUser) {
      const { password, ...safeUser } = foundUser;
      setUser(safeUser as User);
      localStorage.setItem('user', JSON.stringify(safeUser));
      return { success: true, message: "Xush kelibsiz!" };
    }
    
    return { success: false, message: "Telefon raqam yoki parol noto'g'ri!" };
  };

  const register = (u: any) => {
    const usersJson = localStorage.getItem('app_users');
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];
    
    if (users.some(existing => existing.phone === u.phone)) {
      return { success: false, message: "Ushbu telefon raqami allaqachon ro'yxatdan o'tgan!" };
    }

    const newUser: User = {
      id: 'ID' + Math.floor(1000 + Math.random()*9000),
      firstName: u.firstName,
      lastName: u.lastName,
      phone: u.phone,
      password: u.password,
      isPro: false,
      registrationDate: new Date().toISOString(),
      xp: 0,
      correctAnswers: 0,
      level: 1,
      hobbies: u.hobbies || []
    };

    users.push(newUser);
    localStorage.setItem('app_users', JSON.stringify(users));
    
    // Auto login
    const { password, ...safeUser } = newUser;
    setUser(safeUser as User);
    localStorage.setItem('user', JSON.stringify(safeUser));
    
    return { success: true, message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isDarkMode, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

const Navbar = () => {
  const { user, isDarkMode, toggleTheme, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="border-b border-slate-200 dark:border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-[#0a0f1d]/80 backdrop-blur-xl z-50">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
           <Sparkles size={18} />
        </div>
        <span className="text-xl font-black tracking-tight dark:text-white">
          EDU NEXUS
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="p-2 bg-slate-100 dark:bg-white/5 rounded-xl text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform">
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        {user && (
          <button onClick={logout} className="p-2 bg-rose-50 dark:bg-rose-500/10 rounded-xl text-rose-500 hover:scale-110 transition-transform">
             <LogOut size={20} />
          </button>
        )}
      </div>
    </nav>
  );
};

// --- Auth Components ---
const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const HOBBIES = ['Sport', 'Musiqa', 'O\'yinlar', 'Rasm', 'Tarix', 'Ilm', 'Jamiyat', 'Tabiiyat'];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    password: '',
    hobbies: [] as string[]
  });

  const toggleHobby = (hobby: string) => {
    setFormData(prev => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobby)
        ? prev.hobbies.filter(h => h !== hobby)
        : [...prev.hobbies, hobby]
    }));
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const res = login(formData.phone, formData.password);
      if (res.success) navigate('/');
      else setError(res.message);
    } else {
      if (!formData.firstName || !formData.lastName || !formData.phone || !formData.password) {
        setError("Barcha maydonlarni to'ldiring!");
        return;
      }
      if (mode === 'register' && formData.hobbies.length === 0) {
        setError("Kamida bitta hobbilingizni tanlang!");
        return;
      }
      const res = register(formData);
      if (res.success) navigate('/');
      else setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] dark:bg-[#0a0f1d] flex flex-col items-center justify-center p-6 pb-20">
      <div className="mb-10 flex flex-col items-center">
        <div className="w-20 h-20 bg-indigo-600 rounded-[28px] flex items-center justify-center text-white mb-6 shadow-2xl shadow-indigo-500/30">
           <GraduationCap size={40} />
        </div>
        <h1 className="text-4xl font-black mb-1 tracking-tight dark:text-white">
          EDU NEXUS
        </h1>
        <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">
          {mode === 'login' ? 'HISOBINGIZGA KIRING' : 'YANGI HISOB OCHING'}
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[45px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5">
        {error && (
          <div className="mb-6 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 p-4 rounded-2xl flex items-center gap-3 text-rose-600 text-xs font-bold uppercase tracking-wider">
            <AlertCircle size={18} /> {error}
          </div>
        )}
        
        <form onSubmit={handleAuth} className="space-y-6">
          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-indigo-500/60 tracking-wider ml-1 uppercase">ISM</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="Ism" 
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-2 ring-indigo-500/20 dark:text-white" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-indigo-500/60 tracking-wider ml-1 uppercase">FAMILYA</label>
                <input 
                  type="text" 
                  placeholder="Familya" 
                  value={formData.lastName}
                  onChange={e => setFormData({...formData, lastName: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-4 px-4 text-sm outline-none focus:ring-2 ring-indigo-500/20 dark:text-white" 
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-indigo-500/60 tracking-wider ml-1 uppercase">TELEFON RAQAM</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="tel" 
                placeholder="+998" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-2 ring-indigo-500/20 dark:text-white" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-indigo-500/60 tracking-wider ml-1 uppercase">PAROL</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="password" 
                placeholder="••••••••" 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-12 text-sm outline-none focus:ring-2 ring-indigo-500/20 dark:text-white" 
              />
            </div>
          </div>

          {mode === 'register' && (
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-indigo-500/60 tracking-wider ml-1 uppercase">SIZNING QIZIQISHLARI</label>
              <div className="grid grid-cols-2 gap-3">
                {HOBBIES.map((hobby) => (
                  <button
                    key={hobby}
                    type="button"
                    onClick={() => toggleHobby(hobby)}
                    className={`p-3 rounded-2xl font-bold text-sm tracking-wide transition-all border-2 ${
                      formData.hobbies.includes(hobby)
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {hobby}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-[25px] font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 transition-all active:scale-[0.98]">
            {mode === 'login' ? 'KIRISH' : 'RO\'YXATDAN O\'TISH'} <ArrowRight size={18} />
          </button>
        </form>
      </div>

      <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(null); }} className="mt-8 text-[11px] font-bold text-slate-400 hover:text-indigo-600 tracking-widest uppercase transition-colors">
        {mode === 'login' ? 'HISOBINGIZ YO\'QMI? RO\'YXATDAN O\'TING' : 'HISOBINGIZ BORMI? KIRISH'}
      </button>
    </div>
  );
};

const ProfilePage = () => {
  const { user } = useAuth();
  
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 pb-32 md:pb-40">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-black dark:text-white uppercase tracking-tight">Profil</h1>
      </div>

      <div className="bg-white dark:bg-[#161d2f] rounded-[45px] p-8 border border-slate-100 dark:border-white/5 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="relative">
            <div className="w-36 h-36 md:w-44 md:h-44 bg-indigo-600 rounded-[40px] flex items-center justify-center text-white text-6xl font-black shadow-2xl shadow-indigo-500/20">
               {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
               <div className="absolute bottom-2 right-2 bg-white dark:bg-slate-800 p-2.5 rounded-2xl shadow-lg cursor-pointer border border-slate-100 dark:border-white/10 hover:scale-110 transition-transform">
                 <Edit2 size={16} className="text-indigo-600" />
               </div>
            </div>
          </div>

          <div className="flex-1 space-y-6 pt-2">
            <div>
              <h2 className="text-3xl md:text-4xl font-black dark:text-white leading-tight">{user?.firstName} {user?.lastName}</h2>
              <div className="flex items-center gap-2 mt-1">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                 <p className="text-[11px] font-bold text-indigo-500 tracking-[0.2em] uppercase">TALABA • ID: {user?.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/5 p-5 rounded-3xl border border-slate-100 dark:border-transparent">
                <div className="w-10 h-10 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-600">
                   <Phone size={20} />
                </div>
                <div>
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Telefon</p>
                   <p className="text-sm font-black dark:text-white">{user?.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/5 p-5 rounded-3xl border border-slate-100 dark:border-transparent">
                <div className="w-10 h-10 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-500">
                   <HistoryIcon size={20} />
                </div>
                <div>
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Sana</p>
                   <p className="text-sm font-black dark:text-white">{new Date(user?.registrationDate || "").toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            {user?.hobbies && user.hobbies.length > 0 && (
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qiziqishlari</p>
                <div className="flex flex-wrap gap-2">
                  {user.hobbies.map((hobby) => (
                    <span
                      key={hobby}
                      className="px-4 py-2 bg-indigo-100 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold tracking-wide"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-12">
          <div className="bg-[#f8f9fc] dark:bg-white/5 p-8 rounded-[35px] flex flex-col items-center justify-center text-center border border-slate-100 dark:border-transparent">
             <Zap size={24} className="text-amber-500 mb-3" />
             <span className="text-3xl font-black dark:text-white leading-none">{user?.xp}</span>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-2">UMUMIY XP</span>
          </div>
          <div className="bg-[#f8f9fc] dark:bg-white/5 p-8 rounded-[35px] flex flex-col items-center justify-center text-center border border-slate-100 dark:border-transparent">
             <CheckCircle size={24} className="text-emerald-500 mb-3" />
             <span className="text-3xl font-black dark:text-white leading-none">{user?.correctAnswers}</span>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-2">TO'G'RI</span>
          </div>
          <div className="bg-[#f8f9fc] dark:bg-white/5 p-8 rounded-[35px] flex flex-col items-center justify-center text-center border-b-4 border-indigo-600">
             <Trophy size={24} className="text-indigo-600 mb-3" />
             <span className="text-3xl font-black dark:text-white leading-none">{user?.level}</span>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-2">DARAJA</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ... RatingPage, Dashboard, PsychologyTest, StudyChat ...
// (I am keeping the existing logic but ensuring they use the actual user state)

const RatingPage = () => {
  const { user } = useAuth();
  
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 pb-32 md:pb-40">
      <h1 className="text-4xl font-black mb-10 uppercase tracking-tight dark:text-white">Liderlar</h1>

      <div className="relative mb-10">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
        <input 
          type="text" 
          placeholder="O'quvchini qidirish..." 
          className="w-full bg-white dark:bg-[#161d2f] border border-slate-100 dark:border-white/5 py-6 pl-16 pr-6 rounded-[30px] text-sm outline-none focus:ring-4 ring-indigo-500/10 dark:text-white shadow-sm" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
         <div className="bg-indigo-600 rounded-[40px] p-10 text-white relative overflow-hidden shadow-xl shadow-indigo-600/20">
            <Sparkles className="absolute -bottom-8 -right-8 text-white opacity-10" size={140} />
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1 opacity-70">SIZNING XP BALLINGIZ</p>
            <p className="text-6xl font-black">{user?.xp}</p>
         </div>
         <div className="bg-white dark:bg-[#161d2f] border border-slate-100 dark:border-white/5 rounded-[40px] p-10 relative overflow-hidden shadow-sm">
            <Trophy className="absolute -bottom-8 -right-8 text-slate-100 dark:text-white opacity-5" size={140} />
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1 opacity-50 dark:text-slate-400">SIZNING O'RNINGIZ</p>
            <p className="text-6xl font-black dark:text-white">#1</p>
         </div>
      </div>

      <div className="bg-white dark:bg-[#161d2f] rounded-[45px] border border-slate-100 dark:border-white/5 overflow-hidden shadow-sm">
        <div className="p-10 flex items-center justify-between border-b border-slate-50 dark:border-white/5">
           <h3 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-wider">
             <Trophy className="text-amber-500" size={24} /> Top 10 Liderlar
           </h3>
           <div className="flex bg-slate-100 dark:bg-white/5 p-1 rounded-2xl">
              <button className="bg-white dark:bg-indigo-600 px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase shadow-sm dark:text-white">HAFTALIK</button>
              <button className="px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase text-slate-400">OYLIK</button>
           </div>
        </div>

        <div className="divide-y divide-slate-50 dark:divide-white/5">
          <div className="p-8 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
             <div className="flex items-center gap-6">
                <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center">
                   <Trophy className="text-amber-500" size={20} />
                </div>
                <div className="w-16 h-16 bg-indigo-600 rounded-[24px] flex items-center justify-center text-white font-black text-2xl group-hover:scale-105 transition-transform">{user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}</div>
                <div className="text-left">
                   <p className="font-black text-lg dark:text-white">{user?.firstName} {user?.lastName}</p>
                   <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">ID: {user?.id} • TALABA</p>
                </div>
             </div>
             <div className="text-right">
                <p className="font-black text-2xl dark:text-white flex items-center justify-end gap-1.5">
                   <Zap size={20} className="text-amber-500" /> {user?.xp}
                </p>
                <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">UMUMIY XP</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 pb-32 md:pb-40">
      <header className="mb-14">
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter dark:text-white">SALOM, {user?.firstName?.toUpperCase()}! 👋</h1>
        <p className="text-slate-500 dark:text-slate-400 text-xl md:text-2xl font-medium">Bugun qaysi fan bo'yicha bilimlaringizni oshiramiz?</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {SUBJECTS.map((sub) => (
          <div 
            key={sub.id} 
            onClick={() => navigate(`/study/${sub.id}`)}
            className="group relative bg-white dark:bg-[#161d2f] border border-slate-100 dark:border-white/5 p-10 rounded-[45px] hover:border-indigo-600 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2"
          >
            <div className={`w-16 h-16 rounded-[24px] ${sub.color} flex items-center justify-center text-white mb-10 group-hover:rotate-12 transition-transform shadow-lg`}>
              {getIcon(sub.icon, 32)}
            </div>
            <h3 className="text-2xl font-black mb-3 dark:text-white">{sub.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-10 line-clamp-2 leading-relaxed">{sub.description}</p>
            <div className="flex items-center text-indigo-600 font-black text-[10px] tracking-[0.2em] uppercase">
              O'rganishni boshlash <ChevronRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PsychologyTest = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<{ question: string, answer: string }[]>([]);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (ans: string) => {
    const newAnswers = [...answers, { question: PSYCH_QUESTIONS[currentIdx].q, answer: ans }];
    if (currentIdx < PSYCH_QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentIdx(currentIdx + 1);
    } else {
      finishTest(newAnswers);
    }
  };

  const finishTest = async (finalAnswers: { question: string, answer: string }[]) => {
    setIsLoading(true);
    try {
      const result = await generatePsychAnalysis(finalAnswers);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setAnalysis("Xatolik yuz berdi.");
    } finally {
      setIsLoading(false);
    }
  };

  if (analysis) {
    return (
      <div className="max-w-4xl mx-auto p-6 md:p-10 pb-32 md:pb-40">
        <div className="bg-white dark:bg-[#161d2f] border border-white/5 rounded-[45px] p-12 shadow-2xl">
          <h2 className="text-3xl font-black mb-8 dark:text-white uppercase tracking-widest">Tahlil natijasi</h2>
          <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-loose text-base">
            {analysis}
          </div>
          <button onClick={() => navigate('/')} className="mt-12 w-full bg-indigo-600 text-white py-6 rounded-[30px] font-black tracking-widest uppercase shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-transform">Asosiy sahifa</button>
        </div>
      </div>
    );
  }

  if (isLoading) return (
    <div className="h-[70vh] flex flex-col items-center justify-center p-10 text-center">
      <div className="relative mb-8">
         <div className="absolute inset-0 bg-indigo-600 rounded-full blur-3xl opacity-20 animate-pulse" />
         <Loader2 size={80} className="animate-spin text-indigo-600 relative" />
      </div>
      <p className="text-2xl font-black tracking-[0.2em] text-slate-400 uppercase">Tahlil qilinmoqda...</p>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-10 pb-32 md:pb-40">
      <div className="mb-12">
        <div className="h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 shadow-[0_0_20px_#6366f1] transition-all duration-500" style={{ width: `${((currentIdx + 1) / PSYCH_QUESTIONS.length) * 100}%` }} />
        </div>
      </div>
      <div className="bg-white dark:bg-[#161d2f] border border-slate-50 dark:border-white/5 rounded-[45px] p-10 md:p-14 shadow-xl">
        <h3 className="text-2xl md:text-3xl font-black mb-12 leading-tight dark:text-white">{PSYCH_QUESTIONS[currentIdx].q}</h3>
        <div className="grid grid-cols-1 gap-4">
          {PSYCH_QUESTIONS[currentIdx].options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(opt)} className="text-left bg-slate-50 dark:bg-white/5 p-6 md:p-8 rounded-[30px] border border-transparent hover:border-indigo-600 hover:bg-white dark:hover:bg-indigo-600 hover:text-indigo-600 dark:hover:text-white transition-all font-bold group flex justify-between items-center text-lg active:scale-[0.98]">
              {opt}
              <ChevronRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const StudyChat = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const subject = SUBJECTS.find(s => s.id === id);
  const [level, setLevel] = useState<Level | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  if (!subject) return <Navigate to="/" />;
  if (id === 'psychology') return <PsychologyTest />;

  const sendMessage = async () => {
    if (!input.trim() || !level) return;
    const userMsg: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    try {
      const response = await generateResponse(subject.name, level, input, messages, user?.hobbies);
      const aiMsg: Message = { role: 'model', text: response || 'Xatolik.', timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) { console.error(e); } finally { setIsLoading(false); }
  };

  const levelDetails = [
    { name: 'Boshlang\'ich' as Level, desc: 'Asosiy tushunchalar va oson savollar orqali bilim olishni boshlang.', icon: Sprout, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'O\'rta' as Level, desc: 'Chuqurroq tahlil va mantiqiy bog\'liqliklarni o\'rganing.', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { name: 'Yuqori' as Level, desc: 'Murakkab masalalar va ekspert darajasidagi mavzular ustida ishlang.', icon: Crown, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  if (!level) {
    return (
      <div className="max-w-6xl mx-auto p-6 md:p-10 text-center min-h-[calc(100vh-100px)] flex flex-col justify-center pb-32 md:pb-40">
        <div className={`w-28 h-28 rounded-[40px] ${subject.color} flex items-center justify-center text-white mx-auto mb-10 shadow-2xl transform hover:scale-110 transition-all duration-500`}>
          {getIcon(subject.icon, 56)}
        </div>
        <div className="mb-14">
          <h2 className="text-4xl md:text-5xl font-black dark:text-white uppercase tracking-tighter mb-4">{subject.name}</h2>
          <p className="text-slate-400 font-bold tracking-[0.2em] uppercase text-xs">O'zingizga mos qiyinchilik darajasini tanlang</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {levelDetails.map((l) => (
            <button 
              key={l.name} 
              onClick={() => setLevel(l.name)} 
              className="group relative bg-white dark:bg-[#161d2f] border-2 border-slate-50 dark:border-white/5 p-10 rounded-[45px] hover:border-indigo-600 hover:shadow-2xl hover:shadow-indigo-600/10 transition-all duration-500 text-left flex flex-col items-center md:items-start active:scale-[0.98]"
            >
              <div className={`w-16 h-16 ${l.bg} rounded-[24px] flex items-center justify-center ${l.color} mb-8 group-hover:scale-110 transition-transform`}>
                <l.icon size={32} />
              </div>
              <h3 className="text-2xl font-black dark:text-white mb-4 uppercase tracking-tight">{l.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 text-center md:text-left">{l.desc}</p>
              <div className="mt-auto w-full flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="text-[10px] font-black text-indigo-600 tracking-widest uppercase">Tanlash</span>
                 <ArrowRight size={18} className="text-indigo-600" />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col md:flex-row gap-8 p-4 md:p-8 pb-32 md:pb-40 overflow-hidden">
      <div className="w-full md:w-80 hidden md:block">
        <div className="bg-white dark:bg-[#161d2f] rounded-[45px] p-10 border border-slate-50 dark:border-white/5 h-full flex flex-col shadow-sm">
          <button onClick={() => setLevel(null)} className="text-[10px] font-black text-indigo-600 mb-10 flex items-center gap-2 hover:translate-x-[-4px] transition-transform tracking-[0.3em] uppercase"> <ChevronRight size={16} className="rotate-180" /> Orqaga </button>
          <div className={`w-20 h-20 rounded-[28px] ${subject.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
            {getIcon(subject.icon, 36)}
          </div>
          <h3 className="text-3xl font-black mb-1 dark:text-white uppercase tracking-tighter">{subject.name}</h3>
          <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-10">{level}</p>
          
          <div className="mt-auto p-6 bg-slate-50 dark:bg-white/5 rounded-[30px] border-l-4 border-indigo-600">
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Mavzu haqida</p>
             <p className="text-xs dark:text-slate-300 font-medium leading-relaxed">{subject.description}</p>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-white dark:bg-[#161d2f] rounded-[45px] border border-slate-50 dark:border-white/5 flex flex-col relative overflow-hidden shadow-2xl">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-10">
               <div className="w-20 h-20 bg-indigo-600/10 rounded-full flex items-center justify-center text-indigo-600 mb-6">
                  <MessageSquare size={40} />
               </div>
               <h4 className="text-2xl font-black dark:text-white mb-2 uppercase tracking-widest">Chatni boshlang</h4>
               <p className="text-slate-400 text-sm font-medium">{subject.name} bo'yicha savollaringizni bering.</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-6 rounded-[35px] shadow-sm text-base leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none shadow-indigo-600/20' : 'bg-slate-100 dark:bg-white/5 dark:text-white rounded-tl-none'}`}>
                {m.role === 'user' ? (
                  m.text
                ) : (
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                      em: ({ children }) => <em className="italic">{children}</em>,
                      ul: ({ children }) => <ul className="list-disc list-inside mb-2 ml-2">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal list-inside mb-2 ml-2">{children}</ol>,
                      li: ({ children }) => <li className="mb-1">{children}</li>,
                      code: ({ children }) => <code className="bg-black/20 px-2 py-1 rounded font-mono text-xs">{children}</code>,
                      pre: ({ children }) => <pre className="bg-black/20 p-3 rounded mb-2 overflow-x-auto text-xs">{children}</pre>,
                    }}
                  >
                    {m.text}
                  </ReactMarkdown>
                )}
                <p className={`text-[9px] mt-2 font-bold tracking-widest uppercase opacity-40 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-slate-100 dark:bg-white/5 p-6 rounded-[35px] rounded-tl-none">
                  <div className="flex gap-1.5">
                     <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                     <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce delay-150" />
                     <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce delay-300" />
                  </div>
               </div>
            </div>
          )}
        </div>
        <div className="p-6 bg-[#f8f9fc] dark:bg-white/5 border-t border-slate-50 dark:border-white/5 flex gap-3">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()} 
            placeholder="Xabar yozing..." 
            className="flex-1 bg-white dark:bg-white/5 border-none px-8 py-5 rounded-[30px] text-base outline-none focus:ring-4 ring-indigo-500/10 dark:text-white shadow-sm" 
          />
          <button onClick={sendMessage} className="bg-indigo-600 text-white p-5 rounded-full hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all active:scale-90"><Send size={24} /></button>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-[#fcfcfd] dark:bg-[#0a0f1d]">
      <Navbar />
      <main className="flex-1 relative">
        <Routes>
          {!user ? (
            <>
              <Route path="/auth" element={<AuthPage />} />
              <Route path="*" element={<Navigate to="/auth" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Dashboard />} />
              <Route path="/rating" element={<RatingPage />} />
              <Route path="/study/:id" element={<StudyChat />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/auth" element={<Navigate to="/" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </main>
      <BottomNav />
      <footer className="py-20 text-center text-slate-400 text-[10px] font-black tracking-[0.4em] uppercase hidden md:block border-t border-slate-50 dark:border-white/5">
        © 2025 EDU NEXUS TA'LIM PLATFORMASI • INTELLEKTUAL RIVOJLANISH
      </footer>
    </div>
  );
};

const RootApp = () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);

export default RootApp;
