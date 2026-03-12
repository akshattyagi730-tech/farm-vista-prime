import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Landmark, ExternalLink } from "lucide-react";

const schemes = [
  { name: 'PM-KISAN', desc: 'Income support of ₹6,000/year to farmer families', eligibility: 'All small & marginal farmers', amount: '₹6,000/year', status: 'Active' },
  { name: 'PM Fasal Bima Yojana', desc: 'Crop insurance for all food & oilseed crops', eligibility: 'All farmers growing notified crops', amount: 'Variable', status: 'Active' },
  { name: 'Kisan Credit Card', desc: 'Short-term credit for crop production', eligibility: 'All farmers, fishermen, animal husbandry', amount: 'Up to ₹3 lakh', status: 'Active' },
  { name: 'Soil Health Card Scheme', desc: 'Free soil testing and health card issuance', eligibility: 'All farmers', amount: 'Free service', status: 'Active' },
  { name: 'National Mission on Sustainable Agriculture', desc: 'Promote sustainable farming practices', eligibility: 'All farmers in identified areas', amount: 'Variable subsidy', status: 'Active' },
];

export default function GovernmentSchemes() {
  const { t } = useI18n();
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Landmark className="w-6 h-6 text-primary" /> {t('governmentSchemes')}
      </h1>
      <div className="space-y-4">
        {schemes.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="agrimitrr-card">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">{s.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{s.status}</span>
            </div>
            <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
              <span>👤 {s.eligibility}</span>
              <span>💰 {s.amount}</span>
            </div>
            <button className="mt-3 text-sm text-primary font-medium flex items-center gap-1 hover:underline">
              Apply Now <ExternalLink className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
