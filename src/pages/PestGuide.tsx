import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { BugOff, Search } from "lucide-react";
import { useState } from "react";

const pests = [
  { name: 'Aphids', crops: 'Mustard, Wheat', risk: 'High', icon: '🐛', prevention: 'Neem oil spray, ladybug introduction' },
  { name: 'Bollworm', crops: 'Cotton', risk: 'High', icon: '🪱', prevention: 'Bt cotton varieties, pheromone traps' },
  { name: 'Stem Borer', crops: 'Rice, Sugarcane', risk: 'Medium', icon: '🐛', prevention: 'Remove dead hearts, Trichogramma release' },
  { name: 'White Fly', crops: 'Cotton, Vegetables', risk: 'Medium', icon: '🪰', prevention: 'Yellow sticky traps, neem spray' },
  { name: 'Fruit Fly', crops: 'Mango, Guava', risk: 'Medium', icon: '🪰', prevention: 'Methyl eugenol traps, bait sprays' },
  { name: 'Locust', crops: 'All crops', risk: 'High', icon: '🦗', prevention: 'Early warning systems, aerial spraying' },
];

export default function PestGuide() {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const filtered = pests.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.crops.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <BugOff className="w-6 h-6 text-primary" /> {t('pestGuide')}
      </h1>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('search')} className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="agrimitrr-card">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{p.icon}</span>
              <div>
                <p className="font-semibold text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">Affects: {p.crops}</p>
              </div>
              <span className={`ml-auto text-xs px-2 py-1 rounded-full font-medium ${p.risk === 'High' ? 'bg-destructive/10 text-destructive' : 'bg-accent/10 text-accent-foreground'}`}>
                {p.risk}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-3">💡 {p.prevention}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
