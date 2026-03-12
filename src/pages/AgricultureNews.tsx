import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";

const mockNews = [
  { title: 'Government announces new MSP for Rabi crops 2026', source: 'Krishi Jagran', date: '2 hours ago', category: 'Policy' },
  { title: 'Record wheat production expected this season', source: 'Agriculture Today', date: '5 hours ago', category: 'Production' },
  { title: 'New organic farming subsidies available for small farmers', source: 'Dainik Bhaskar', date: '1 day ago', category: 'Subsidies' },
  { title: 'Climate change impact on Indian agriculture: ICAR report', source: 'The Hindu', date: '1 day ago', category: 'Research' },
  { title: 'Digital agriculture platform launched for 5 states', source: 'Economic Times', date: '2 days ago', category: 'Technology' },
  { title: 'Drip irrigation adoption increases 30% in Maharashtra', source: 'Loksatta', date: '3 days ago', category: 'Technology' },
];

export default function AgricultureNews() {
  const { t } = useI18n();
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Newspaper className="w-6 h-6 text-primary" /> {t('agricultureNews')}
      </h1>
      <div className="space-y-4">
        {mockNews.map((n, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="agrimitrr-card cursor-pointer">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-foreground">{n.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.source} • {n.date}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">{n.category}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
