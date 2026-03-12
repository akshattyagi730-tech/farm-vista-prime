import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, RefreshCw, TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function MandiPrices() {
  const { t } = useI18n();
  const [prices, setPrices] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadPrices = async () => {
    setLoading(true);
    const data = await api.getMandiPrices();
    setPrices(data);
    setLoading(false);
  };

  useEffect(() => { loadPrices(); }, []);

  const trendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-primary" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const filtered = prices.filter(p => p.crop.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{t('mandiPrices')}</h1>
        <button onClick={loadPrices} className="px-4 py-2 rounded-lg bg-muted text-foreground text-sm font-medium flex items-center gap-2 hover:bg-muted/80">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> {t('refresh')}
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('search')} className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-24 skeleton-pulse" />)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.crop} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="agrimitrr-card">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{p.icon}</span>
                  <div>
                    <p className="font-semibold text-foreground">{p.crop}</p>
                    <p className="text-xs text-muted-foreground">{p.mandi}</p>
                  </div>
                </div>
                {trendIcon(p.trend)}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="bg-muted rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">{t('minPrice')}</p>
                  <p className="font-semibold text-foreground">₹{p.min}</p>
                </div>
                <div className="bg-primary/10 rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">{t('currentPrice')}</p>
                  <p className="font-bold text-primary text-lg">₹{p.price}</p>
                </div>
                <div className="bg-muted rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">{t('maxPrice')}</p>
                  <p className="font-semibold text-foreground">₹{p.max}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-right">{t('perQuintal')}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
