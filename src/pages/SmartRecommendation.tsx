import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, MapPin, Ruler, Mountain, Calendar, Loader2 } from "lucide-react";

export default function SmartRecommendation() {
  const { t } = useI18n();
  const [form, setForm] = useState({ location: '', farmSize: '', soilType: '', season: '' });
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const data = await api.getRecommendations(form);
    setResults(data);
    setLoading(false);
  };

  const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silt', 'Black Cotton', 'Red'];
  const seasons = ['kharif', 'rabi', 'annual'];

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Brain className="w-6 h-6 text-primary" /> {t('smartRecommendation')}
      </h1>

      <div className="agrimitrr-card space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-1"><MapPin className="w-4 h-4" /> {t('location')}</label>
            <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="e.g., Indore, MP" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-1"><Ruler className="w-4 h-4" /> {t('farmSize')}</label>
            <input value={form.farmSize} onChange={e => setForm({...form, farmSize: e.target.value})} placeholder="e.g., 5 acres" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-1"><Mountain className="w-4 h-4" /> {t('soilType')}</label>
            <select value={form.soilType} onChange={e => setForm({...form, soilType: e.target.value})} className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none">
              <option value="">Select</option>
              {soilTypes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-1"><Calendar className="w-4 h-4" /> {t('season')}</label>
            <select value={form.season} onChange={e => setForm({...form, season: e.target.value})} className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none">
              <option value="">Select</option>
              {seasons.map(s => <option key={s} value={s}>{t(s)}</option>)}
            </select>
          </div>
        </div>
        <button onClick={handleSubmit} disabled={loading} className="px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />} {t('getRecommendations')}
        </button>
      </div>

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((r, i) => (
            <motion.div key={r.crop} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className="agrimitrr-card">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-foreground">{r.crop}</h3>
                <div className="flex gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${r.profitability === 'High' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent-foreground'}`}>
                    Profit: {r.profitability}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${r.risk === 'Low' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                    Risk: {r.risk}
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{r.reason}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
