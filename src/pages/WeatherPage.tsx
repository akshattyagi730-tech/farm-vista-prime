import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Droplets, Wind, Sun, Thermometer } from "lucide-react";

export default function Weather() {
  const { t } = useI18n();
  const [data, setData] = useState<any>(null);

  useEffect(() => { api.getWeather().then(setData); }, []);

  if (!data) return <div className="space-y-4"><div className="h-48 skeleton-pulse" /><div className="h-32 skeleton-pulse" /></div>;

  const now = new Date();
  const dateString = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const timeString = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-foreground">{t('weather')}</h1>
        <div className="text-left sm:text-right text-muted-foreground">
          <p className="font-medium text-foreground">{dateString}</p>
          <p className="text-sm">{timeString}</p>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="agrimitrr-card gradient-hero text-primary-foreground p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-medium opacity-90 mb-2">📍 {data.location || 'Delhi, India'}</p>
            <p className="text-6xl font-bold">{data.temperature}°C</p>
            <p className="text-xl mt-1 text-primary-foreground/80">{data.condition}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2"><Droplets className="w-5 h-5" /> {t('humidity')}: {data.humidity}%</div>
            <div className="flex items-center gap-2"><Wind className="w-5 h-5" /> {t('windSpeed')}: {data.windSpeed} km/h</div>
            <div className="flex items-center gap-2"><Cloud className="w-5 h-5" /> {t('rainPrediction')}: {data.rainPrediction}%</div>
            <div className="flex items-center gap-2"><Sun className="w-5 h-5" /> {t('uvIndex')}: {data.uvIndex}</div>
          </div>
        </div>
      </motion.div>

      <div className="agrimitrr-card p-4 bg-muted">
        <p className="text-sm text-muted-foreground">💡 <strong>{t('farmingAdvice')}:</strong> {data.advice}</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">{t('fiveDayForecast')}</h2>
        <div className="grid grid-cols-5 gap-3">
          {data.forecast.map((f: any, i: number) => (
            <motion.div key={f.day} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="agrimitrr-card text-center p-4">
              <p className="text-sm font-medium text-muted-foreground">{f.day}</p>
              <p className="text-4xl my-3">{f.icon}</p>
              <p className="text-xl font-bold text-foreground">{f.temp}°C</p>
              <p className="text-xs text-muted-foreground capitalize">{f.condition}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
