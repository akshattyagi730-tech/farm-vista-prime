import { useState, useEffect } from 'react';
import { useI18n, languageNames, type Language } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, MapPin, Leaf, Phone, Mail, MessageCircle, Sun, CloudRain, 
  Sprout, IndianRupee, Camera, Save, Plus, ChevronDown, CheckCircle2,
  Tractor, Droplet, Globe, ThermometerSun, ShieldCheck, HelpCircle
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const { t, language, setLanguage } = useI18n();
  const [activeTab, setActiveTab] = useState<'profile' | 'farm' | 'support'>('profile');
  
  // Profile State
  const [profileImg, setProfileImg] = useState("https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer&backgroundColor=e8f5e9");
  
  // Personal Info State
  const [personalInfo, setPersonalInfo] = useState({
    name: "Ramesh Kumar", phone: "+91 9876543210", village: "Palampur", district: "Kangra", state: "Himachal Pradesh", landSize: "12"
  });

  // Farm Info State
  const [farmInfo, setFarmInfo] = useState({ soilType: "Alluvial Soil", crops: "Wheat, Rice, Mustard" });

  // Support Form State
  const [supportForm, setSupportForm] = useState({ subject: "", category: "Crop Advice", message: "" });

  const [location, setLocation] = useState<{lat: number, lng: number, name: string} | null>(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    const savedPersonal = localStorage.getItem('agrimitrr_personal');
    const savedFarm = localStorage.getItem('agrimitrr_farm');
    if (savedPersonal) setPersonalInfo(JSON.parse(savedPersonal));
    if (savedFarm) setFarmInfo(JSON.parse(savedFarm));
  }, []);

  const savePersonalInfo = () => {
    if (!personalInfo.name || !personalInfo.phone) {
      toast.error("Name and Phone are required fields!");
      return;
    }
    localStorage.setItem('agrimitrr_personal', JSON.stringify(personalInfo));
    toast.success("Personal information saved successfully!");
  };

  const saveFarmInfo = () => {
    localStorage.setItem('agrimitrr_farm', JSON.stringify(farmInfo));
    toast.success("Farm details updated globally!");
  };

  const submitSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportForm.subject || !supportForm.message) {
      toast.error("Please fill in all support fields.");
      return;
    }
    toast.success("Support ticket created. We will reach out shortly!");
    setSupportForm({ subject: "", category: "Crop Advice", message: "" });
  };

  const getLiveLocation = () => {
    setLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setTimeout(() => { // fake geocoding delay
            setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, name: `${personalInfo.village}, ${personalInfo.district}` });
            setLocating(false);
            toast.success("Live Location Fetched!");
          }, 800);
        },
        (err) => {
          toast.error("Location access denied.");
          setLocating(false);
        }
      );
    } else {
      toast.error("Geolocation not supported");
      setLocating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-24 h-full relative">
      
      {/* Dashboard Header / Welcome */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg overflow-hidden relative">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute right-20 -bottom-10 w-32 h-32 bg-green-400/20 rounded-full blur-xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex items-center gap-6 text-center md:text-left">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full border-4 border-white/30 overflow-hidden bg-white shadow-xl">
                <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <button 
                onClick={() => setProfileImg(`https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}&backgroundColor=e8f5e9`)}
                className="absolute bottom-0 right-0 p-2 bg-white text-green-700 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{personalInfo.name}</h1>
              <p className="text-green-100 font-medium opacity-90">{personalInfo.village}, {personalInfo.state}</p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/20 flex items-center gap-1">
                  <Tractor className="w-3 h-3" /> {personalInfo.landSize} Acres
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/20 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified Farmer
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">
             <div className="bg-black/20 backdrop-blur-md px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-white/10 w-full sm:w-auto justify-between">
                <Globe className="w-5 h-5 text-white/80" />
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-white font-medium outline-none cursor-pointer text-sm"
                >
                  {(Object.entries(languageNames) as [Language, string][]).map(([code, name]) => (
                    <option key={code} value={code} className="text-black">{name}</option>
                  ))}
                </select>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Smart Dashboard Mini Widgets Preview */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="glass-card bg-white/70 dark:bg-black/40 p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-500">
               <CloudRain className="w-6 h-6" />
            </div>
            <div><p className="text-xs text-muted-foreground font-semibold uppercase">Weather</p><p className="font-bold text-foreground">28°C, Clear</p></div>
         </div>
         <div className="glass-card bg-white/70 dark:bg-black/40 p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600">
               <Sprout className="w-6 h-6" />
            </div>
            <div><p className="text-xs text-muted-foreground font-semibold uppercase">Crop Health</p><p className="font-bold text-green-600">Excellent</p></div>
         </div>
         <div className="glass-card bg-white/70 dark:bg-black/40 p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center text-orange-600">
               <IndianRupee className="w-6 h-6" />
            </div>
            <div><p className="text-xs text-muted-foreground font-semibold uppercase">Mandi Trends</p><p className="font-bold text-orange-600">+2.4% Up</p></div>
         </div>
         <div className="glass-card bg-white/70 dark:bg-black/40 p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-4 hover:shadow-md transition-all cursor-pointer" onClick={getLiveLocation}>
            <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600">
               <MapPin className="w-6 h-6" />
            </div>
            <div>
               <p className="text-xs text-muted-foreground font-semibold uppercase">Farm GPS</p>
               <p className="font-bold text-purple-700 dark:text-purple-400 text-sm truncate w-24">{location ? "Active" : "Tap to Sync"}</p>
            </div>
         </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border pb-px overflow-x-auto no-scrollbar">
        {[
          { id: 'profile', label: 'Personal & Farm', icon: User },
          { id: 'support', label: 'Help & Support', icon: Phone }
        ].map((tab) => (
           <button
             key={tab.id}
             onClick={() => setActiveTab(tab.id as 'profile'|'support')}
             className={`px-5 py-3 font-semibold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
               activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
             }`}
           >
             <tab.icon className="w-4 h-4" /> {tab.label}
           </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {activeTab === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            
            {/* Personal Details Form */}
            <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
               <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 blur-3xl rounded-full" />
               <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground"><User className="text-primary w-6 h-6" /> Personal Details</h2>
               
               <div className="space-y-4 relative z-10">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">Full Name *</label>
                     <input value={personalInfo.name} onChange={e => setPersonalInfo({...personalInfo, name: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">Phone Number *</label>
                     <input value={personalInfo.phone} onChange={e => setPersonalInfo({...personalInfo, phone: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                   </div>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">Village</label>
                     <input value={personalInfo.village} onChange={e => setPersonalInfo({...personalInfo, village: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">District</label>
                     <input value={personalInfo.district} onChange={e => setPersonalInfo({...personalInfo, district: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">State</label>
                     <input value={personalInfo.state} onChange={e => setPersonalInfo({...personalInfo, state: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                   </div>
                 </div>

                 <div className="pt-2">
                   <button onClick={savePersonalInfo} className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-sm active:scale-95">
                     <Save className="w-5 h-5" /> Save Changes
                   </button>
                 </div>
               </div>
            </div>

            {/* Farm Profile Form */}
            <div className="space-y-6">
              <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-sm block hover:shadow-md transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full" />
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground"><Leaf className="text-primary w-6 h-6" /> Farm Profile</h2>
                
                <div className="space-y-4 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-muted-foreground">Total Land Size (Acres)</label>
                      <input type="number" value={personalInfo.landSize} onChange={e => setPersonalInfo({...personalInfo, landSize: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-muted-foreground">Soil Type</label>
                      <div className="relative">
                        <select value={farmInfo.soilType} onChange={e => setFarmInfo({...farmInfo, soilType: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow appearance-none">
                          <option>Alluvial Soil</option>
                          <option>Black Soil</option>
                          <option>Red & Yellow Soil</option>
                          <option>Laterite Soil</option>
                          <option>Sandy/Arid Soil</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-muted-foreground flex justify-between">
                      Current Crops (Tag separated)
                      <span className="text-xs text-primary cursor-pointer hover:underline">+ Suggest Based on Soil</span>
                    </label>
                    <input 
                      value={farmInfo.crops} 
                      onChange={e => setFarmInfo({...farmInfo, crops: e.target.value})} 
                      placeholder="e.g. Wheat, Cotton, Sugarcane"
                      className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" 
                    />
                  </div>

                  <div className="pt-2">
                    <button onClick={saveFarmInfo} className="w-full sm:w-auto px-6 py-3 bg-secondary text-secondary-foreground border border-border font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-secondary/80 transition-all shadow-sm active:scale-95">
                      <Save className="w-5 h-5" /> Update Farm Info
                    </button>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-black rounded-3xl p-6 border border-slate-700 shadow-xl overflow-hidden relative">
                 <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #3b82f6 0%, transparent 50%)' }} />
                 <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                   <div className="flex items-center gap-4 text-white">
                      <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                         <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold">Live GPS Tracking</h3>
                        <p className="text-sm text-slate-400">
                          {location ? `Pinned: ${location.name} (${location.lat.toFixed(4)}, ${location.lng.toFixed(4)})` : "Not synced"}
                        </p>
                      </div>
                   </div>
                   <button 
                     onClick={getLiveLocation} 
                     disabled={locating}
                     className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
                   >
                     {locating ? <span className="animate-pulse">Syncing...</span> : "Get Exact Maps Pin"}
                   </button>
                 </div>
              </div>
            </div>

          </motion.div>
        )}

        {activeTab === 'support' && (
          <motion.div key="support" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8 pt-2">
             
             {/* Quick Contacts */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card bg-white/60 dark:bg-black/40 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl hover:-translate-y-1 transition-transform shadow-sm">
                   <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 mb-4">
                     <Phone className="w-7 h-7" />
                   </div>
                   <h3 className="text-xl font-bold text-foreground">1800-180-1551</h3>
                   <p className="text-muted-foreground font-medium text-sm mt-1">Kisan Call Center (Toll Free)</p>
                </div>
                
                <div className="glass-card bg-white/60 dark:bg-black/40 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl hover:-translate-y-1 transition-transform shadow-sm">
                   <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 mb-4">
                     <MessageCircle className="w-7 h-7" />
                   </div>
                   <h3 className="text-xl font-bold text-foreground">WhatsApp</h3>
                   <button className="text-green-600 font-bold text-sm mt-1 hover:underline flex items-center gap-1">Open Chat <Plus className="w-3 h-3"/></button>
                </div>

                <div className="glass-card bg-white/60 dark:bg-black/40 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl hover:-translate-y-1 transition-transform shadow-sm">
                   <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-amber-600 mb-4">
                     <Mail className="w-7 h-7" />
                   </div>
                   <h3 className="text-xl font-bold text-foreground truncate">support@agrimitrr.in</h3>
                   <p className="text-muted-foreground font-medium text-sm mt-1">Response within 24 hours</p>
                </div>
             </div>

             {/* Support Form */}
             <div className="bg-card border border-border p-6 sm:p-8 rounded-3xl shadow-sm max-w-3xl mx-auto">
               <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                 <HelpCircle className="w-6 h-6 text-primary" /> Send us a Message
               </h2>
               <form onSubmit={submitSupport} className="space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">Subject</label>
                     <input 
                       required value={supportForm.subject} onChange={e => setSupportForm({...supportForm, subject: e.target.value})} 
                       placeholder="Short description of issue"
                       className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow" 
                     />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-sm font-semibold text-muted-foreground">Category</label>
                     <div className="relative">
                       <select value={supportForm.category} onChange={e => setSupportForm({...supportForm, category: e.target.value})} className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow appearance-none">
                         <option>Crop Advice</option>
                         <option>Technical Issue</option>
                         <option>Government Scheme Help</option>
                         <option>Other</option>
                       </select>
                       <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                     </div>
                   </div>
                 </div>
                 
                 <div className="space-y-1.5">
                   <label className="text-sm font-semibold text-muted-foreground">Message</label>
                   <textarea 
                     required value={supportForm.message} onChange={e => setSupportForm({...supportForm, message: e.target.value})} 
                     rows={4} placeholder="How can we help you today?"
                     className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none transition-shadow resize-none" 
                   />
                 </div>

                 <div className="pt-2">
                   <button type="submit" className="w-full sm:w-auto px-8 py-3 bg-foreground text-background font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity active:scale-95 flex items-center justify-center gap-2">
                      Submit Ticket
                   </button>
                 </div>
               </form>
             </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Floating Action Button */}
      <button className="fixed bottom-28 md:bottom-8 right-4 md:right-8 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-4 border-white dark:border-black">
        <Plus className="w-6 h-6" />
      </button>

    </div>
  );
}
