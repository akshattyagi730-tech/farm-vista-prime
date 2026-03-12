import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Users, MessageSquare, Heart, Share2 } from "lucide-react";

const posts = [
  { user: 'Rajesh Kumar', location: 'Indore, MP', text: 'My wheat crop is growing great this season! Used organic fertilizer for the first time.', likes: 24, comments: 8, time: '2 hours ago', avatar: '👨‍🌾' },
  { user: 'Sunita Devi', location: 'Karnal, Haryana', text: 'Has anyone tried drip irrigation for rice? Looking for advice on setup costs.', likes: 15, comments: 12, time: '5 hours ago', avatar: '👩‍🌾' },
  { user: 'Mahesh Patel', location: 'Rajkot, Gujarat', text: 'Cotton prices looking good at Rajkot mandi. Planning to sell next week.', likes: 31, comments: 5, time: '1 day ago', avatar: '👨‍🌾' },
];

export default function Community() {
  const { t } = useI18n();
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Users className="w-6 h-6 text-primary" /> {t('community')}
      </h1>
      <div className="space-y-4">
        {posts.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="agrimitrr-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{p.avatar}</span>
              <div>
                <p className="font-semibold text-foreground text-sm">{p.user}</p>
                <p className="text-xs text-muted-foreground">{p.location} • {p.time}</p>
              </div>
            </div>
            <p className="text-sm text-foreground">{p.text}</p>
            <div className="flex items-center gap-6 mt-4 pt-3 border-t border-border">
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"><Heart className="w-4 h-4" /> {p.likes}</button>
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"><MessageSquare className="w-4 h-4" /> {p.comments}</button>
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"><Share2 className="w-4 h-4" /> Share</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
