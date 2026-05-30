import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  Bell,
  BellRing,
  Moon,
  Sun,
  MousePointerClick,
  Globe,
  Currency,
  Save,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface SettingToggle {
  id: string;
  label: string;
  description: string;
  icon: typeof Bell;
  defaultEnabled: boolean;
}

const toggles: SettingToggle[] = [
  {
    id: 'email_notifications',
    label: 'Email Notifications',
    description: 'Receive email alerts for conversions and new coupons',
    icon: Bell,
    defaultEnabled: true,
  },
  {
    id: 'push_notifications',
    label: 'Push Notifications',
    description: 'Get push notifications on your browser',
    icon: BellRing,
    defaultEnabled: true,
  },
  {
    id: 'dark_mode',
    label: 'Dark Mode',
    description: 'Use dark theme across the platform',
    icon: Moon,
    defaultEnabled: true,
  },
  {
    id: 'click_tracking',
    label: 'Click Tracking',
    description: 'Allow tracking of your affiliate link clicks',
    icon: MousePointerClick,
    defaultEnabled: true,
  },
];

const currencies = [
  { value: 'INR', label: '₹ INR - Indian Rupee' },
  { value: 'USD', label: '$ USD - US Dollar' },
  { value: 'EUR', label: '€ EUR - Euro' },
  { value: 'GBP', label: '£ GBP - British Pound' },
  { value: 'AUD', label: 'A$ AUD - Australian Dollar' },
];

const languages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी (Hindi)' },
  { value: 'bn', label: 'বাংলা (Bengali)' },
  { value: 'te', label: 'తెలుగు (Telugu)' },
  { value: 'mr', label: 'मराठी (Marathi)' },
  { value: 'ta', label: 'தமிழ் (Tamil)' },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, boolean>>(
    Object.fromEntries(toggles.map((t) => [t.id, t.defaultEnabled])),
  );
  const [currency, setCurrency] = useState('INR');
  const [language, setLanguage] = useState('en');
  const [saving, setSaving] = useState(false);

  const toggleSetting = (id: string) => {
    setSettings((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Settings saved successfully!');
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
        <p className="text-muted mt-1">Customize your experience</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl p-6 md:p-8"
      >
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary-light" />
          Preferences
        </h2>

        <div className="space-y-6">
          {toggles.map((toggle) => {
            const isDarkMode = toggle.id === 'dark_mode';
            return (
              <div
                key={toggle.id}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                    {isDarkMode && settings.dark_mode ? (
                      <Moon className="w-4 h-4 text-primary-light" />
                    ) : isDarkMode ? (
                      <Sun className="w-4 h-4 text-muted" />
                    ) : (
                      <toggle.icon className="w-4 h-4 text-primary-light" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{toggle.label}</p>
                    <p className="text-xs text-muted">{toggle.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting(toggle.id)}
                  className={cn(
                    'relative w-11 h-6 rounded-full transition-all duration-300 shrink-0',
                    settings[toggle.id]
                      ? 'bg-gradient-to-r from-primary to-accent'
                      : 'bg-white/10',
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-all duration-300 shadow-md',
                      settings[toggle.id] && 'translate-x-5',
                    )}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl p-6 md:p-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5 flex items-center gap-2">
              <Currency className="w-4 h-4 text-primary-light" />
              Currency Preference
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
            >
              {currencies.map((c) => (
                <option key={c.value} value={c.value} className="bg-card text-white">
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5 flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary-light" />
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.value} value={l.value} className="bg-card text-white">
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Settings
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
