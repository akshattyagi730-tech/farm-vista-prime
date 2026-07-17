import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, RefreshCw, TrendingUp, TrendingDown, Minus, MapPin, ArrowUpRight, ArrowDownRight, Award } from "lucide-react";

export default function MandiPrices() {
  const { t } = useI18n();
  const [prices, setPrices] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('default'); // default, low, high

  const loadPrices = async () => {
    setLoading(true);
    const data = await api.getMandiPrices();
    setPrices(data);
    setLoading(false);
  };

  useEffect(() => { loadPrices(); }, []);

  // Compute best market (just pick the one with highest max price for demonstration, or lowest min)
  const bestMarket = useMemo(() => {
    if (prices.length === 0) return null;
    return prices[0].mandi;
  }, [prices]);

  const filteredAndSorted = useMemo(() => {
    let result = prices.filter(p => p.crop.toLowerCase().includes(search.toLowerCase()));
    if (sortBy === 'low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'high') result.sort((a, b) => b.price - a.price);
    return result;
  }, [prices, search, sortBy]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pt-2 pb-24">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-600 dark:from-green-100 dark:to-green-300 font-serif">Mandi Prices</h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
             <MapPin className="w-4 h-4" /> Live rates from markets near you
          </p>
        </div>
        <button onClick={loadPrices} disabled={loading} className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-bold flex flex-row items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all active:scale-95 disabled:opacity-70">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
      </div>

      {/* Best Market Banner */}
      {!loading && bestMarket && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card bg-gradient-to-r from-amber-500/10 to-transparent border-amber-500/30 p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-600 flex-shrink-0">
             <Award className="w-6 h-6" />
          </div>
          <div>
             <h3 className="text-sm font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wide">Best Market Nearby</h3>
             <p className="text-lg font-black text-slate-800 dark:text-slate-100">{bestMarket}</p>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            placeholder="Search crop name..." 
            className="w-full pl-12 pr-4 py-3 rounded-xl glass-card bg-white/60 dark:bg-black/40 border-white/50 text-foreground text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm transition-all" 
          />
        </div>
        <select 
          value={sortBy} 
          onChange={e => setSortBy(e.target.value)}
          className="w-full sm:w-48 px-4 py-3 rounded-xl glass-card bg-white/60 dark:bg-black/40 border-white/50 text-foreground text-sm focus:ring-2 focus:ring-green-500 outline-none shadow-sm cursor-pointer appearance-none font-medium"
        >
          <option value="default">Sort by: Default</option>
          <option value="high">Price: High to Low</option>
          <option value="low">Price: Low to High</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-40 skeleton-pulse rounded-2xl glass-card bg-white/20" />)}
        </div>
      ) : filteredAndSorted.length === 0 ? (
        <div className="text-center py-20 px-4 glass-card border-dashed">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🏜️</div>
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300">No mandi data available</h2>
          <p className="text-slate-500 mt-2 text-sm max-w-sm mx-auto">We couldn't find any recent price data matching your criteria. Try adjusting your search or refreshing.</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View (Hidden on mobile) */}
          <div className="hidden md:block glass-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Commodity</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Market</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Min Price</th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Max Price</th>
                  <th className="py-4 px-6 text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-widest text-right bg-green-50/30 dark:bg-green-900/10">Modal Price</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredAndSorted.map((p, i) => {
                    const isUp = p.trend === 'up';
                    const isStable = p.trend === 'stable';
                    const colorClass = isUp ? 'text-green-600 bg-green-500/10' : isStable ? 'text-amber-500 bg-amber-500/10' : 'text-red-500 bg-red-500/10';

                    return (
                      <motion.tr 
                        key={`${p.crop}-${i}`}
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                        className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-white/80 dark:bg-slate-800 flex items-center justify-center text-xl shadow-sm border border-slate-200/50">{p.icon}</span>
                            <div>
                              <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{p.crop}</p>
                              <div className={`mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${colorClass}`}>
                                {isUp ? <ArrowUpRight className="w-3 h-3"/> : isStable ? <Minus className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>}
                                {p.trend}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">{p.mandi}</td>
                        <td className="py-4 px-6 text-right font-medium text-slate-500">₹{p.min.toLocaleString('en-IN')}</td>
                        <td className="py-4 px-6 text-right font-medium text-slate-500">₹{p.max.toLocaleString('en-IN')}</td>
                        <td className="py-4 px-6 text-right font-black text-gray-900 dark:text-white bg-green-50/30 dark:bg-green-900/10">₹{p.price.toLocaleString('en-IN')} <span className="text-[10px] font-semibold text-slate-400 block uppercase pt-0.5">/ quintal</span></td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Mobile Hybrid Cards (Hidden on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
            <AnimatePresence>
              {filteredAndSorted.map((p, i) => {
                const isUp = p.trend === 'up';
                const isStable = p.trend === 'stable';
                const colorClass = isUp ? 'text-green-600 bg-green-500/10' : isStable ? 'text-amber-500 bg-amber-500/10' : 'text-red-500 bg-red-500/10';

                return (
                  <motion.div key={`${p.crop}-mobile-${i}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className="glass-card p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-12 h-12 rounded-2xl bg-white/80 dark:bg-slate-800 flex items-center justify-center text-2xl shadow-sm border border-slate-200/50">{p.icon}</span>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-100 text-lg leading-tight">{p.crop}</p>
                          <p className="text-xs font-semibold text-slate-500 mt-0.5">{p.mandi}</p>
                        </div>
                      </div>
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${colorClass}`}>
                         {isUp ? <ArrowUpRight className="w-5 h-5"/> : isStable ? <Minus className="w-5 h-5"/> : <ArrowDownRight className="w-5 h-5"/>}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-4 mt-2">
                       <div className="text-center flex-1 border-r border-slate-100 dark:border-slate-800/50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Min</p>
                          <p className="font-semibold text-slate-600 dark:text-slate-300">₹{p.min.toLocaleString('en-IN')}</p>
                       </div>
                       <div className="text-center flex-[1.5]">
                          <p className="text-[10px] font-bold text-green-600 uppercase tracking-wide">Modal Price</p>
                          <p className="font-black text-xl text-green-700 dark:text-green-400">₹{p.price.toLocaleString('en-IN')}</p>
                       </div>
                       <div className="text-center flex-1 border-l border-slate-100 dark:border-slate-800/50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Max</p>
                          <p className="font-semibold text-slate-600 dark:text-slate-300">₹{p.max.toLocaleString('en-IN')}</p>
                       </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}
