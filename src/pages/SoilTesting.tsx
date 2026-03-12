import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { TestTube, MapPin } from "lucide-react";

export default function SoilTesting() {
  const { t } = useI18n();
  const mockResults = [
    { parameter: 'pH Level', value: '6.8', status: 'Normal', range: '6.0 - 7.5' },
    { parameter: 'Nitrogen (N)', value: '280 kg/ha', status: 'Medium', range: '250 - 500 kg/ha' },
    { parameter: 'Phosphorus (P)', value: '18 kg/ha', status: 'Low', range: '25 - 50 kg/ha' },
    { parameter: 'Potassium (K)', value: '320 kg/ha', status: 'High', range: '120 - 280 kg/ha' },
    { parameter: 'Organic Carbon', value: '0.5%', status: 'Low', range: '0.75 - 1.0%' },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <TestTube className="w-6 h-6 text-primary" /> {t('soilTesting')}
      </h1>

      <div className="agrimitrr-card">
        <h2 className="font-semibold text-foreground mb-4">Submit Soil Sample</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-1"><MapPin className="w-4 h-4" /> Field Location</label>
            <input placeholder="e.g., Field A, North Block" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Sample Date</label>
            <input type="date" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:ring-2 focus:ring-ring outline-none" />
          </div>
        </div>
        <button className="mt-4 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
          Request Testing
        </button>
      </div>

      <div className="agrimitrr-card">
        <h2 className="font-semibold text-foreground mb-4">Latest Results - Field A</h2>
        <div className="space-y-3">
          {mockResults.map((r, i) => (
            <motion.div key={r.parameter} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="text-sm font-medium text-foreground">{r.parameter}</p>
                <p className="text-xs text-muted-foreground">Range: {r.range}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">{r.value}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.status === 'Normal' || r.status === 'High' ? 'bg-primary/10 text-primary' : r.status === 'Low' ? 'bg-destructive/10 text-destructive' : 'bg-accent/10 text-accent-foreground'}`}>
                  {r.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
