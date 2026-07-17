import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Landmark, ExternalLink, Search, Bookmark, BookmarkCheck, HeartHandshake, ShieldCheck, Droplet, CreditCard, ShoppingBag, PiggyBank } from "lucide-react";

interface Scheme {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  eligibility: string;
  eligibilityHi: string;
  benefits: string;
  benefitsHi: string;
  category: string;
  iconStr: string;
  url: string;
}

export default function GovernmentSchemes() {
  const { t, language } = useI18n();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      const data = await api.getSchemes();
      setSchemes(data);
      setLoading(false);
    };
    fetchSchemes();
    
    const saved = localStorage.getItem('agrimitrr_bookmarked_schemes');
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let updated;
    if (bookmarks.includes(id)) {
      updated = bookmarks.filter(b => b !== id);
    } else {
      updated = [...bookmarks, id];
    }
    setBookmarks(updated);
    localStorage.setItem('agrimitrr_bookmarked_schemes', JSON.stringify(updated));
  };

  const categories = ['All', 'Support', 'Insurance', 'Loan', 'Market', 'Irrigation'];

  const filteredSchemes = useMemo(() => {
    return schemes.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.nameHi.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || s.category === category;
      return matchSearch && matchCategory;
    });
  }, [schemes, search, category]);

  const getIcon = (iconStr: string) => {
    switch (iconStr) {
      case 'money': return <PiggyBank className="w-8 h-8 text-green-600 dark:text-green-400" />;
      case 'shield': return <ShieldCheck className="w-8 h-8 text-amber-500" />;
      case 'leaf': return <HeartHandshake className="w-8 h-8 text-green-500" />;
      case 'water': return <Droplet className="w-8 h-8 text-blue-500" />;
      case 'card': return <CreditCard className="w-8 h-8 text-purple-500" />;
      case 'market': return <ShoppingBag className="w-8 h-8 text-orange-500" />;
      default: return <Landmark className="w-8 h-8 text-primary" />;
    }
  };

  const isHi = language === 'hi';

  const handleApply = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pt-2 pb-24">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-600 dark:from-green-100 dark:to-green-300 font-serif flex items-center gap-3">
            <Landmark className="w-8 h-8 text-green-600 dark:text-green-400 drop-shadow-sm" /> 
            {isHi ? 'किसानों के लिए सरकारी योजनाएं' : 'Government Schemes for Farmers'}
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2">
            {isHi ? 'केंद्रीय और राज्य कृषि सहायता कार्यक्रमों तक पहुंचें।' : 'Access central and state agricultural support programs.'}
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            placeholder={isHi ? 'योजना खोजें...' : 'Search for a scheme...'} 
            className="w-full pl-12 pr-4 py-3 rounded-xl glass-card bg-white/60 dark:bg-black/40 border-white/50 text-foreground text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm transition-all" 
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 pt-1">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${
              category === c 
                ? 'bg-green-600 text-white border-green-600 shadow-md shadow-green-600/20' 
                : 'bg-white/50 dark:bg-black/40 text-slate-600 dark:text-slate-300 border-white/50 dark:border-slate-800 hover:bg-white/80 dark:hover:bg-slate-800'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[1,2,3,4].map(i => <div key={i} className="h-48 skeleton-pulse rounded-2xl glass-card bg-white/20" />)}
        </div>
      ) : filteredSchemes.length === 0 ? (
        <div className="text-center py-20 px-4 glass-card border-dashed">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🏛️</div>
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">No schemes found</h2>
          <p className="text-slate-500 mt-2 text-sm max-w-sm mx-auto">Try adjusting your category filters or search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <AnimatePresence>
            {filteredSchemes.map((s, i) => {
              const bookmarked = bookmarks.includes(s.id);
              
              return (
                <motion.div 
                  layout
                  key={s.id} 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }} 
                  className="glass-card p-6 flex flex-col justify-between hover:border-green-500/40 group relative overflow-hidden"
                  onClick={() => handleApply(s.url)}
                  role="button"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-150" />
                  
                  <div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div className="flex gap-4 items-start">
                        <div className="w-14 h-14 rounded-2xl bg-white/80 dark:bg-black/40 flex items-center justify-center shadow-sm border border-slate-200/50 dark:border-slate-800">
                          {getIcon(s.iconStr)}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 leading-tight">
                            {isHi ? s.nameHi : s.name}
                          </h3>
                          <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700">
                            {s.category}
                          </span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={(e) => toggleBookmark(s.id, e)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        {bookmarked ? <BookmarkCheck className="w-6 h-6 text-green-600" /> : <Bookmark className="w-6 h-6 text-slate-400 hover:text-green-500" />}
                      </button>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 relative z-10 font-medium">
                      {isHi ? s.descriptionHi : s.description}
                    </p>
                    
                    <div className="space-y-3 mb-6 relative z-10 border-l-2 border-green-500/30 pl-3">
                      <div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Eligibility</p>
                         <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{isHi ? s.eligibilityHi : s.eligibility}</p>
                      </div>
                      <div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Key Benefits</p>
                         <p className="text-xs font-semibold text-green-700 dark:text-green-400 mt-0.5">{isHi ? s.benefitsHi : s.benefits}</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 border-t border-slate-100 dark:border-slate-800/50 pt-4 flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-medium block">
                       {isHi ? 'आधिकारिक सरकारी लिंक:' : 'Official Government Link:'} <br/> 
                       <span className="text-slate-400">{s.url.replace('https://', '')}</span>
                    </span>
                    <button 
                      className="px-5 py-2.5 rounded-xl bg-green-50 dark:bg-green-900/40 text-green-700 dark:text-green-400 font-bold text-sm flex items-center gap-2 group-hover:bg-green-600 group-hover:text-white transition-all shadow-sm"
                      onClick={(e) => { e.stopPropagation(); handleApply(s.url); }}
                    >
                      {isHi ? 'अभी आवेदन करें' : 'Apply Now'} <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
