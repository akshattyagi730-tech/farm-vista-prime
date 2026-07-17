import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Droplets, Clock, MapPin, Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Stage1Svg = ({ className }: {className?: string}) => (
  <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMax meet">
    <path d="M10,95 Q50,85 90,95 C95,97 95,100 90,100 L10,100 C5,100 5,97 10,95 Z" fill="#78350f"/>
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.1 }} style={{ transformOrigin: "50px 90px" }}>
      <path d="M50,90 Q45,70 50,60" stroke="#4ade80" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M50,60 C40,60 35,50 35,45 C40,45 45,50 50,60" fill="#4ade80"/>
      <path d="M50,60 C60,60 65,50 65,45 C60,45 55,50 50,60" fill="#4ade80"/>
    </motion.g>
  </svg>
);

const Stage2Svg = ({ className }: {className?: string}) => (
  <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMax meet">
    <path d="M10,95 Q50,85 90,95 C95,97 95,100 90,100 L10,100 C5,100 5,97 10,95 Z" fill="#78350f"/>
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.2 }} style={{ transformOrigin: "50px 90px" }}>
      <path d="M50,90 Q55,50 50,25" stroke="#22c55e" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M52,65 C40,65 30,55 30,45 C40,45 45,52 52,65" fill="#22c55e"/>
      <path d="M48,45 C60,45 70,35 70,25 C60,25 55,32 48,45" fill="#22c55e"/>
      <path d="M50,25 C40,25 35,15 35,10 C40,10 45,15 50,25" fill="#22c55e"/>
      <path d="M50,25 C60,25 65,15 65,10 C60,10 55,15 50,25" fill="#22c55e"/>
    </motion.g>
  </svg>
);

const Stage3Svg = ({ className }: {className?: string}) => (
  <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMax meet">
    <path d="M10,95 Q50,85 90,95 C95,97 95,100 90,100 L10,100 C5,100 5,97 10,95 Z" fill="#78350f"/>
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.4, delay: 0.3 }} style={{ transformOrigin: "50px 90px" }}>
      <path d="M50,90 Q45,50 50,20" stroke="#16a34a" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M48,65 C30,65 20,50 20,40 C35,40 40,50 48,65" fill="#16a34a"/>
      <path d="M52,45 C70,45 80,30 80,20 C65,20 60,30 52,45" fill="#16a34a"/>
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 }} style={{ transformOrigin: "50px 10px" }}>
        <circle cx="50" cy="15" r="5" fill="#fbbf24"/>
        <circle cx="45" cy="10" r="5" fill="#fcd34d"/>
        <circle cx="55" cy="10" r="5" fill="#fcd34d"/>
        <circle cx="50" cy="5" r="5" fill="#fef3c7"/>
      </motion.g>
    </motion.g>
  </svg>
);

const Stage4Svg = ({ className }: {className?: string}) => (
  <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMax meet">
    <path d="M10,95 Q50,85 90,95 C95,97 95,100 90,100 L10,100 C5,100 5,97 10,95 Z" fill="#78350f"/>
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.4, delay: 0.4 }} style={{ transformOrigin: "50px 90px" }}>
      <path d="M50,90 Q55,50 50,20" stroke="#eab308" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M52,65 C30,65 20,50 20,40 C35,40 40,50 52,65" fill="#eab308"/>
      <path d="M48,45 C70,45 80,30 80,20 C65,20 60,30 48,45" fill="#eab308"/>
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7 }} style={{ transformOrigin: "50px 20px" }}>
        <circle cx="50" cy="15" r="8" fill="#f59e0b"/>
        <circle cx="42" cy="22" r="6" fill="#f59e0b"/>
        <circle cx="58" cy="22" r="6" fill="#f59e0b"/>
      </motion.g>
    </motion.g>
  </svg>
);

export default function CropGuide() {
  const { t } = useI18n();
  const [crops, setCrops] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState<any | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [userRegion, setUserRegion] = useState<string>('All India');

  useEffect(() => { 
    api.getCropGuide().then(setCrops); 
    api.getWeather().then(setWeatherData);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(position => {
         const lat = position.coords.latitude;
         if (lat >= 25) setUserRegion('North India');
         else if (lat >= 20) setUserRegion('Central India');
         else setUserRegion('South India');
      });
    }
  }, []);

  const filtered = crops.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    
    let matchFilter = false;
    if (filter === 'all') matchFilter = true;
    else if (filter === 'recommended') {
      const regionMatch = c.region === userRegion || c.region === 'All India' || c.region.includes(userRegion.split(' ')[0]);
      matchFilter = regionMatch;
    } else {
      matchFilter = c.season === filter;
    }

    return matchSearch && matchFilter;
  });

  const filters = ['all', 'kharif', 'rabi', 'annual', 'recommended'];

  return (
    <div className="max-w-6xl space-y-6 relative">
      <h1 className="text-2xl font-bold text-foreground">{t('cropGuide')}</h1>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('search')} className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
        </div>
        <div className="flex gap-2">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
              {t(f)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filtered.map((crop, i) => (
          <motion.div 
            key={crop.name} 
            onClick={() => {
              setSelectedCrop(crop);
              setIsLoadingDetails(true);
              setTimeout(() => setIsLoadingDetails(false), 800); // 800ms smooth loading animation
            }} 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.05 }} 
            className="agrimitrr-card text-center cursor-pointer hover:border-primary transition-colors group"
          >
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2.5 + (i%3)*0.5, ease: "easeInOut" }} className="text-4xl mb-3 drop-shadow-md">
              {crop.icon}
            </motion.div>
            <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{crop.name}</p>
            <Badge variant="secondary" className="mt-2 text-xs">{t(crop.season)}</Badge>
            <div className="mt-3 text-xs text-muted-foreground space-y-1">
              <p>⏱ {crop.duration}</p>
              <p>💧 {crop.water}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCrop && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
             <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-card w-full max-w-2xl rounded-2xl shadow-xl border border-border p-6 max-h-[90vh] overflow-y-auto relative min-h-[400px]">
                
                {isLoadingDetails ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-card rounded-2xl z-20">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="w-16 h-16 border-4 border-muted border-t-primary rounded-full mb-4"
                    />
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }} className="text-primary font-medium">
                      Loading crop details...
                    </motion.p>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <motion.span animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="text-5xl drop-shadow-lg p-2 bg-primary/10 rounded-2xl">
                          {selectedCrop.icon}
                        </motion.span>
                        <div>
                          <h2 className="text-2xl font-bold text-foreground">{selectedCrop.name}</h2>
                          <Badge className="mt-1" variant="secondary">{t(selectedCrop.season)}</Badge>
                        </div>
                      </div>
                      <button onClick={() => setSelectedCrop(null)} className="p-2 hover:bg-muted rounded-full transition-colors"><X className="w-5 h-5 text-muted-foreground" /></button>
                    </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-muted p-3 rounded-lg"><Clock className="w-4 h-4 mb-2 text-primary"/> <p className="text-xs text-muted-foreground">Duration</p><p className="text-sm font-medium">{selectedCrop.duration}</p></div>
                  <div className="bg-muted p-3 rounded-lg"><Droplets className="w-4 h-4 mb-2 text-primary"/> <p className="text-xs text-muted-foreground">Water</p><p className="text-sm font-medium">{selectedCrop.water}</p></div>
                  <div className="bg-muted p-3 rounded-lg"><MapPin className="w-4 h-4 mb-2 text-primary"/> <p className="text-xs text-muted-foreground">Region</p><p className="text-sm font-medium">{selectedCrop.region || 'All India'}</p></div>
                  <div className="bg-muted p-3 rounded-lg"><Leaf className="w-4 h-4 mb-2 text-primary"/> <p className="text-xs text-muted-foreground">Soil</p><p className="text-sm font-medium">{selectedCrop.soil || 'Loamy'}</p></div>
                </div>

                {selectedCrop.howToGrow && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2 text-foreground">How to Grow</h3>
                    <div className="space-y-3">
                      <div><strong className="text-primary block text-sm">🌱 Preparation</strong> <p className="text-muted-foreground text-sm">{selectedCrop.howToGrow.preparation}</p></div>
                      <div><strong className="text-primary block text-sm">🖐️ Sowing</strong> <p className="text-muted-foreground text-sm">{selectedCrop.howToGrow.sowing}</p></div>
                      <div><strong className="text-primary block text-sm">💧 Irrigation</strong> <p className="text-muted-foreground text-sm">{selectedCrop.howToGrow.irrigation}</p></div>
                      <div><strong className="text-primary block text-sm">🌾 Harvesting</strong> <p className="text-muted-foreground text-sm">{selectedCrop.howToGrow.harvesting}</p></div>
                      {selectedCrop.howToGrow.healthyTips && (
                        <div className="mt-4 bg-accent/10 p-3 rounded-xl border border-accent/20">
                          <strong className="text-accent block text-sm flex items-center gap-2">🛡️ Healthy & Organic Growing Tips</strong> 
                          <p className="text-accent-foreground/90 text-sm mt-1">{selectedCrop.howToGrow.healthyTips}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Growth Timeline Section */}
                <div className="mt-8">
                  <h3 className="text-xl font-bold border-b pb-3 mb-4 text-foreground">Crop growth stages.</h3>
                  <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar">
                    {(()=>{
                      let dStr = selectedCrop.duration || "100 days";
                      let days = 100;
                      if (dStr.toLowerCase().includes('perennial')) days = 365;
                      else {
                        const matches = dStr.match(/\d+/g);
                        if (matches && matches.length > 0) {
                          days = parseInt(matches[matches.length - 1]);
                          if(dStr.toLowerCase().includes('month')) days = days * 30;
                        }
                      }
                      const s1 = Math.max(1, Math.round(days * 0.15));
                      const s2 = Math.round(days * 0.50);
                      const s3 = Math.round(days * 0.80);
                      const stages = [
                        { label: t('Tillering Phase'), Svg: Stage1Svg, range: `1 - ${s1} days` },
                        { label: t('Internode Elongation'), Svg: Stage2Svg, range: `${s1 + 1} - ${s2} days` },
                        { label: t('Crop Maturity'), Svg: Stage3Svg, range: `${s2 + 1} - ${s3} days` },
                        { label: t('Final Harvest'), Svg: Stage4Svg, range: `${s3 + 1} - ${days} days` },
                      ];
                      
                      return stages.map((stage, idx) => (
                        <div 
                          key={idx} 
                          className="snap-start shrink-0 w-48 rounded-3xl p-5 flex flex-col items-center justify-between text-center bg-card border border-border/50 hover:bg-primary/10 hover:border-primary/50 transition-all cursor-pointer group"
                        >
                          <div>
                            <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                              {stage.label}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">{stage.range}</p>
                          </div>
                          <div className="mt-6 w-full h-24 flex items-end justify-center">
                            <stage.Svg className="w-24 h-24 drop-shadow-sm group-hover:scale-110 transition-transform duration-300" />
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
                </motion.div>
                )}
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
