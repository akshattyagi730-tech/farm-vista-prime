import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { useI18n, languageNames, type Language } from "@/lib/i18n";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import AnimatedBackground from "./AnimatedBackground";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage } = useI18n();
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'));

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <SidebarProvider>
      <AnimatedBackground />
      <div className="min-h-screen flex w-full relative z-0 bg-transparent text-slate-800 dark:text-slate-100">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center justify-between px-4 sticky top-0 z-20 glass-card rounded-none border-t-0 border-x-0 shadow-sm mx-0 bg-white/40 dark:bg-black/30">
            <SidebarTrigger className="text-foreground" />
            <div className="flex items-center gap-3">
              <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
                <SelectTrigger className="w-32 h-9 text-sm glass-card bg-white/60 dark:bg-black/40 border-0 shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.entries(languageNames) as [Language, string][]).map(([code, name]) => (
                    <SelectItem key={code} value={code}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <button onClick={toggleDark} className="w-9 h-9 rounded-full glass-card bg-white/60 dark:bg-black/40 flex items-center justify-center hover:bg-white/80 transition-colors text-foreground shadow-none border-0">
                {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-4 h-4" />}
              </button>
              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/40 shadow-sm ml-2">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer&backgroundColor=e8f5e9" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 pb-24 overflow-x-hidden">
            {children}
          </main>
          
          {/* Mobile Bottom Nav */}
          <nav className="md:hidden fixed bottom-0 left-0 w-full glass-card bg-white/80 dark:bg-black/80 rounded-t-3xl rounded-b-none border-x-0 border-b-0 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 flex justify-around items-center px-4 py-3 pb-6">
             <a href="/" className="flex flex-col items-center gap-1 text-primary">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-primary/20 stroke-primary stroke-2 stroke-linejoin-round stroke-linecap-round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
               <span className="text-[10px] font-semibold">Home</span>
             </a>
             <a href="/weather" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2 stroke-linejoin-round stroke-linecap-round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>
               <span className="text-[10px] font-semibold">Weather</span>
             </a>
             
             {/* Scan Float Button */}
             <a href="/disease-detection" className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white -mt-8 shadow-lg shadow-primary/40 border-4 border-white dark:border-slate-900 active:scale-95 transition-transform">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
             </a>

             <a href="/mandi-prices" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2 stroke-linejoin-round">
                 <line x1="12" y1="1" x2="12" y2="23"></line>
                 <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
               </svg>
               <span className="text-[10px] font-semibold">Market</span>
             </a>
             <a href="/settings" className="flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
               <span className="text-[10px] font-semibold">Settings</span>
             </a>
          </nav>
        </div>
      </div>
    </SidebarProvider>
  );
}
