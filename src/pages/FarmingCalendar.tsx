import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function FarmingCalendar() {
  const { t } = useI18n();
  const [tasks, setTasks] = useState<any>(null);

  useEffect(() => { api.getCalendarTasks().then(setTasks); }, []);

  if (!tasks) return <div className="space-y-4"><div className="h-32 skeleton-pulse" /></div>;

  const Section = ({ title, icon: Icon, items, color }: any) => (
    <div>
      <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
        <Icon className={`w-5 h-5 ${color}`} /> {title}
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No tasks</p>
      ) : (
        <div className="space-y-3">
          {items.map((task: any, i: number) => (
            <motion.div key={task.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="agrimitrr-card flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color === 'text-destructive' ? 'bg-destructive/10' : color === 'text-primary' ? 'bg-primary/10' : 'bg-muted'}`}>
                <CalendarDays className={`w-5 h-5 ${color}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{task.task}</p>
                <p className="text-xs text-muted-foreground">{task.crop} • {task.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl space-y-8">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <CalendarDays className="w-6 h-6 text-primary" /> {t('farmingCalendar')}
      </h1>
      <Section title={t('overdueTasks')} icon={AlertTriangle} items={tasks.overdue} color="text-destructive" />
      <Section title={t('upcomingTasks')} icon={Clock} items={tasks.upcoming} color="text-accent" />
      <Section title={t('completedTasks')} icon={CheckCircle2} items={tasks.completed} color="text-primary" />
    </div>
  );
}
