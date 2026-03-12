import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CropGuide() {
  const { t } = useI18n();
  const [crops, setCrops] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => { api.getCropGuide().then(setCrops); }, []);

  const filtered = crops.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || c.season === filter;
    return matchSearch && matchFilter;
  });

  const filters = ['all', 'kharif', 'rabi', 'annual'];

  return (
    <div className="max-w-6xl space-y-6">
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
          <motion.div key={crop.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="agrimitrr-card text-center cursor-pointer">
            <div className="text-4xl mb-3">{crop.icon}</div>
            <p className="font-semibold text-foreground">{crop.name}</p>
            <Badge variant="secondary" className="mt-2 text-xs">{t(crop.season)}</Badge>
            <div className="mt-3 text-xs text-muted-foreground space-y-1">
              <p>⏱ {crop.duration}</p>
              <p>💧 {crop.water}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
