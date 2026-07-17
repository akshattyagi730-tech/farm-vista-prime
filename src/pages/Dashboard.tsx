import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sprout, AlertTriangle, TrendingUp, Cloud, Droplets, Wind, Camera, BookOpen, Mic, Store, CalendarDays, ShieldAlert, ArrowUpRight, ArrowDownRight, Info, Landmark, ShieldPlus, Youtube } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fadeIn = (i: number) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.1, duration: 0.5 } });

export default function Dashboard() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [weather, setWeather] = useState<any>(null);
  const [mandiPrices, setMandiPrices] = useState<any[]>([]);

  useEffect(() => { 
    api.getWeather().then(setWeather);
    api.getMandiPrices().then(setMandiPrices);
  }, []);

  const stats = [
    { label: t('cropsTracked') || 'Crops Tracked', value: '12', icon: Sprout, bgColor: 'bg-green-500/10 dark:bg-green-500/20', textColor: 'text-green-600 dark:text-green-400' },
    { label: t('activeAlerts') || 'Active Alerts', value: '3', icon: AlertTriangle, bgColor: 'bg-amber-500/10 dark:bg-amber-500/20', textColor: 'text-amber-500 dark:text-amber-400' },
  ];

  const quickActions = [
    { key: 'scanCrop', label: 'Scan Crop', icon: Camera, url: '/disease-detection' },
    { key: 'weather', label: 'Weather', icon: Droplets, url: '/weather' },
    { key: 'cropGuide', label: 'Crop Guide', icon: BookOpen, url: '/crop-guide' },
    { key: 'mandiPrices', label: 'Mandi Prices', icon: Store, url: '/mandi-prices' },
    { key: 'calendar', label: 'Calendar', icon: CalendarDays, url: '/farming-calendar' },
    { key: 'voiceAssistant', label: 'Ask AI', icon: Mic, url: '/ai-assistant' },
    { key: 'governmentSchemes', label: 'Schemes', icon: Landmark, url: '/government-schemes' },
    { key: 'animalHusbandry', label: 'Livestock', icon: ShieldPlus, url: '/animal-husbandry' },
    { key: 'ddKisan', label: 'DD Kisan', icon: Youtube, url: '/dd-kisan' },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pt-4 relative z-0">
      
      {/* Hero Greeting */}
      <motion.div {...fadeIn(0)} className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-600 dark:from-green-100 dark:to-green-300 drop-shadow-sm font-serif">Good Morning, Kisan! 🌾</h1>
        <p className="text-green-900/80 dark:text-green-100/80 mt-2 text-lg font-medium">Your farm dashboard is ready for a productive day.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...fadeIn(i + 1)} className="glass-card flex items-center gap-5 p-5">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${s.bgColor} ${s.textColor} shadow-inner`}>
              <s.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground drop-shadow-sm font-sans">{s.value}</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        
        {/* Left Column: Crop Status & Weather */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Crop Status Card */}
          <motion.div {...fadeIn(4)} className="glass-card p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-green-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="flex justify-between items-start mb-6 align-top">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/60 dark:bg-white/10 flex items-center justify-center text-green-700 dark:text-green-300 shadow-sm border border-white/40">
                  <Sprout className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Wheat Crop (Rabi)</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Planted: 45 days ago</p>
                </div>
              </div>
              <div className="bg-green-100 dark:bg-green-900/60 text-green-700 dark:text-green-300 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 border border-green-200 dark:border-green-800">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Healthy
              </div>
            </div>
            
            <div className="mb-6">
              <div className="w-full h-2.5 bg-slate-200/50 dark:bg-slate-700/50 rounded-full overflow-hidden mb-2 shadow-inner">
                <div className="h-full bg-gradient-to-r from-green-600 to-green-400 w-[85%] rounded-full shadow-sm" />
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>Vegetative Stage</span>
                <span>85% Optimal</span>
              </div>
            </div>

            <button onClick={() => navigate('/disease-detection')} className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all hover:shadow-green-600/50 active:scale-[0.98]">
              <Camera className="w-5 h-5" />
              Scan Crop for Pests
            </button>
          </motion.div>

          {/* Weather Card */}
          <motion.div {...fadeIn(5)} className="glass-card bg-gradient-to-br from-green-700/90 to-green-900/90 dark:from-green-900 dark:to-black/80 text-white border-none p-6 shadow-xl shadow-green-900/20">
            <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-4">
              <h2 className="text-lg font-bold flex items-center gap-2"><Cloud className="w-5 h-5" /> Weather Forecast</h2>
              <div className="text-right">
                <p className="text-sm font-semibold opacity-90">📍 Meerut, UP</p>
                <p className="text-xs opacity-70">{new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
              </div>
            </div>

            <div className="flex items-center gap-8 mb-6">
              <div className="animate-pulse-slow drop-shadow-lg">
                 {/* Big weather icon placeholder */}
                 <svg className="w-20 h-20 text-yellow-300" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>
              </div>
              <div>
                <div className="text-5xl font-bold tracking-tighter drop-shadow-md">29°C</div>
                <div className="text-lg font-medium opacity-90 mt-1">Partly Cloudy</div>
                <div className="flex gap-4 mt-2 opacity-80 text-sm font-medium">
                  <span className="flex items-center gap-1"><Droplets className="w-4 h-4"/> 45%</span>
                  <span className="flex items-center gap-1"><Wind className="w-4 h-4"/> 12 km/h</span>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Forecast */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x">
              {[
                { time: 'Now', temp: '29°', icon: '⛅', active: true },
                { time: '12:00', temp: '31°', icon: '☀️' },
                { time: '15:00', temp: '33°', icon: '☀️' },
                { time: '18:00', temp: '29°', icon: '⛅' },
                { time: '21:00', temp: '26°', icon: '🌙' },
              ].map((f) => (
                <div key={f.time} className={`min-w-[70px] snap-center rounded-2xl p-3 flex flex-col items-center gap-2 backdrop-blur-sm transition-colors ${f.active ? 'bg-white/30 border border-white/50 shadow-sm' : 'bg-white/10 border border-transparent'}`}>
                  <span className="text-xs font-semibold opacity-90">{f.time}</span>
                  <span className="text-2xl drop-shadow-sm">{f.icon}</span>
                  <span className="text-lg font-bold">{f.temp}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-5 bg-yellow-400/20 border-l-4 border-yellow-400 p-3 rounded-r-xl text-sm font-medium flex gap-3 items-center backdrop-blur-sm">
               <Info className="w-5 h-5 text-yellow-300 flex-shrink-0" />
               <p>Optimal conditions for field work today. Best soil moisture retention.</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Alerts, Analytics, Quick Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Actions Grid */}
          <motion.div {...fadeIn(6)} className="grid grid-cols-3 gap-3">
            {quickActions.map((a) => (
              <button key={a.key} onClick={() => navigate(a.url)} className="glass-card flex flex-col items-center gap-2 p-4 pt-5 hover:bg-white/80 dark:hover:bg-slate-800/80 group">
                <div className="w-12 h-12 rounded-2xl bg-white/50 dark:bg-slate-800 flex items-center justify-center text-green-700 dark:text-green-400 shadow-sm border border-white/40 group-hover:scale-110 group-hover:bg-green-100 group-hover:text-green-600 transition-all duration-300">
                  <a.icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 text-center tracking-wide">{a.label}</span>
              </button>
            ))}
          </motion.div>



          {/* Farm Analytics Combined Card */}
          <motion.div {...fadeIn(8)} className="glass-card p-6">
            

            {/* Mandi Prices */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Mandi Prices ({mandiPrices.length > 0 ? mandiPrices[0].mandi : 'Loading...'})</h3>
              <button onClick={() => navigate('/mandi-prices')} className="text-xs font-bold text-green-600 hover:text-green-700">View All</button>
            </div>
            
            <div className="space-y-0 text-sm">
              {mandiPrices.slice(0, 3).map((m, i) => {
                const isUp = m.trend === 'up';
                const isStable = m.trend === 'stable';
                const colorClass = isUp ? 'text-green-600' : isStable ? 'text-amber-500' : 'text-red-500';
                
                return (
                  <div key={m.crop} className={`flex justify-between items-center py-3 ${i !== 2 ? 'border-b border-slate-200 dark:border-slate-700/50' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/60 dark:bg-black/20 flex items-center justify-center text-lg shadow-sm border border-white/30">{m.icon}</div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{m.crop}</p>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase">per quintal</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-slate-800 dark:text-slate-100">₹{m.price.toLocaleString('en-IN')}</p>
                      <p className={`text-[11px] font-bold flex items-center gap-1 justify-end ${colorClass}`}>
                        {isUp ? <ArrowUpRight className="w-3 h-3"/> : isStable ? null : <ArrowDownRight className="w-3 h-3"/>} 
                        {isStable ? 'Stable' : m.trend.charAt(0).toUpperCase() + m.trend.slice(1)}
                      </p>
                    </div>
                  </div>
                );
              })}
              {mandiPrices.length === 0 && (
                <div className="py-8 text-center text-slate-500">
                   <div className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                   Loading prices...
                </div>
              )}
            </div>

          </motion.div>
        
        </div>
      </div>
    </div>
  );
}
