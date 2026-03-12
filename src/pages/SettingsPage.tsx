import { useI18n, languageNames, type Language } from "@/lib/i18n";
import { Settings as SettingsIcon, Globe, Moon, Bell, User } from "lucide-react";

export default function SettingsPage() {
  const { t, language, setLanguage } = useI18n();

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <SettingsIcon className="w-6 h-6 text-primary" /> {t('settings')}
      </h1>

      <div className="agrimitrr-card space-y-4">
        <div className="flex items-center gap-3">
          <User className="w-5 h-5 text-muted-foreground" />
          <div>
            <p className="font-semibold text-foreground">Profile</p>
            <p className="text-sm text-muted-foreground">Manage your account details</p>
          </div>
        </div>
      </div>

      <div className="agrimitrr-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold text-foreground">{t('language')}</p>
              <p className="text-sm text-muted-foreground">Choose your preferred language</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.entries(languageNames) as [Language, string][]).map(([code, name]) => (
            <button key={code} onClick={() => setLanguage(code)} className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${language === code ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="agrimitrr-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-semibold text-foreground">{t('darkMode')}</p>
              <p className="text-sm text-muted-foreground">Toggle dark mode from the header</p>
            </div>
          </div>
        </div>
      </div>

      <div className="agrimitrr-card">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <div>
            <p className="font-semibold text-foreground">Notifications</p>
            <p className="text-sm text-muted-foreground">Configure alerts and reminders</p>
          </div>
        </div>
      </div>
    </div>
  );
}
