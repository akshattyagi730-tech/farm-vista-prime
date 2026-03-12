import { useI18n } from "@/lib/i18n";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sprout, AlertTriangle, TrendingUp, Cloud, Droplets, Wind, Camera, BookOpen, Brain, Store, Newspaper, BugOff, CalendarDays, Users, Mic, TestTube } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fadeIn = (i: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.08, duration: 0.4 } });

export default function Dashboard() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => { api.getWeather().then(setWeather); }, []);

  const stats = [
    { label: t('cropsTracked'), value: '12', icon: Sprout, color: 'text-primary' },
    { label: t('activeAlerts'), value: '3', icon: AlertTriangle, color: 'text-accent' },
    { label: t('marketUp'), value: '+5.2%', icon: TrendingUp, color: 'text-secondary' },
  ];

  const quickActions = [
    { key: 'scanCrop', icon: Camera, url: '/disease-detection' },
    { key: 'weather', icon: Cloud, url: '/weather' },
    { key: 'cropGuide', icon: BookOpen, url: '/crop-guide' },
    { key: 'smartRecommendation', icon: Brain, url: '/smart-recommendation' },
    { key: 'mandiPrices', icon: Store, url: '/mandi-prices' },
    { key: 'news', icon: Newspaper, url: '/agriculture-news' },
    { key: 'pestGuide', icon: BugOff, url: '/pest-guide' },
    { key: 'calendar', icon: CalendarDays, url: '/farming-calendar' },
    { key: 'community', icon: Users, url: '/community' },
    { key: 'voiceAssistant', icon: Mic, url: '/ai-assistant' },
    { key: 'soilTesting', icon: TestTube, url: '/soil-testing' },
    { key: 'market', icon: TrendingUp, url: '/mandi-prices' },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Greeting */}
      <motion.div {...fadeIn(0)} className="gradient-hero rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">{t('goodMorning')}, Kisan! 🌾</h1>
        <p className="text-primary-foreground/80 mt-1 text-lg">Your farm dashboard is ready.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...fadeIn(i + 1)} className="agrimitrr-card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${s.color}`}>
              <s.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weather Card */}
      <motion.div {...fadeIn(4)} className="agrimitrr-card">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Cloud className="w-5 h-5 text-primary" /> {t('weatherForecast')}
        </h2>
        {weather ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="col-span-2 md:col-span-2 bg-muted rounded-xl p-4">
              <p className="text-4xl font-bold text-foreground">{weather.temperature}°C</p>
              <p className="text-muted-foreground">{weather.condition}</p>
              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><Droplets className="w-4 h-4" /> {t('humidity')}: {weather.humidity}%</p>
                <p className="flex items-center gap-2"><Wind className="w-4 h-4" /> {t('windSpeed')}: {weather.windSpeed} km/h</p>
                <p>🌧️ {t('rainPrediction')}: {weather.rainPrediction}%</p>
              </div>
            </div>
            {weather.forecast?.slice(0, 3).map((f: any) => (
              <div key={f.day} className="bg-muted rounded-xl p-4 text-center">
                <p className="text-sm font-medium text-muted-foreground">{f.day}</p>
                <p className="text-3xl my-2">{f.icon}</p>
                <p className="text-lg font-semibold text-foreground">{f.temp}°C</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-32 skeleton-pulse" />
        )}
        {weather && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">💡 <strong>{t('farmingAdvice')}:</strong> {weather.advice}</p>
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div {...fadeIn(5)}>
        <h2 className="text-lg font-semibold text-foreground mb-4">{t('quickActions')}</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {quickActions.map((a) => (
            <button
              key={a.key}
              onClick={() => navigate(a.url)}
              className="agrimitrr-card flex flex-col items-center gap-2 p-4 cursor-pointer hover:border-primary/30"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-primary">
                <a.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-foreground text-center leading-tight">{t(a.key)}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
