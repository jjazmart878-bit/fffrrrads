import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  Palette,
  Mail,
  Lock,
  Percent,
  Globe,
  Save,
  Loader2,
  ChevronDown,
  ChevronUp,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface SettingSection {
  id: string;
  title: string;
  icon: typeof Settings;
  fields: { key: string; label: string; type: string; placeholder?: string }[];
}

const sections: SettingSection[] = [
  {
    id: 'general',
    title: 'General',
    icon: Globe,
    fields: [
      { key: 'siteName', label: 'Site Name', type: 'text', placeholder: 'CouponKitty' },
      { key: 'description', label: 'Description', type: 'text', placeholder: 'Premium affiliate marketplace' },
      { key: 'logoUrl', label: 'Logo URL', type: 'text', placeholder: 'https://example.com/logo.png' },
      { key: 'faviconUrl', label: 'Favicon URL', type: 'text', placeholder: 'https://example.com/favicon.ico' },
    ],
  },
  {
    id: 'theme',
    title: 'Theme',
    icon: Palette,
    fields: [
      { key: 'primaryColor', label: 'Primary Color', type: 'color' },
      { key: 'secondaryColor', label: 'Secondary Color', type: 'color' },
      { key: 'accentColor', label: 'Accent Color', type: 'color' },
    ],
  },
  {
    id: 'smtp',
    title: 'SMTP',
    icon: Mail,
    fields: [
      { key: 'smtpHost', label: 'SMTP Host', type: 'text', placeholder: 'smtp.example.com' },
      { key: 'smtpPort', label: 'Port', type: 'number', placeholder: '587' },
      { key: 'smtpUser', label: 'Username', type: 'text', placeholder: 'user@example.com' },
      { key: 'smtpPass', label: 'Password', type: 'password' },
      { key: 'smtpFrom', label: 'From Email', type: 'email', placeholder: 'noreply@example.com' },
    ],
  },
  {
    id: 'jwt',
    title: 'JWT',
    icon: Lock,
    fields: [
      { key: 'jwtSecret', label: 'Secret Key', type: 'password', placeholder: '••••••••••••••••' },
      { key: 'jwtExpiry', label: 'Expiry Time (hours)', type: 'number', placeholder: '24' },
    ],
  },
  {
    id: 'affiliate',
    title: 'Affiliate',
    icon: Percent,
    fields: [
      { key: 'defaultCommission', label: 'Default Commission Rate (%)', type: 'number', placeholder: '10' },
      { key: 'cookieDuration', label: 'Cookie Duration (days)', type: 'number', placeholder: '30' },
    ],
  },
];

const defaultValues: Record<string, string> = {
  siteName: 'CouponKitty',
  description: 'Premium affiliate marketplace',
  logoUrl: '',
  faviconUrl: '',
  primaryColor: '#7C3AED',
  secondaryColor: '#FFFFFF',
  accentColor: '#8B5CF6',
  smtpHost: '',
  smtpPort: '587',
  smtpUser: '',
  smtpPass: '',
  smtpFrom: '',
  jwtSecret: '',
  jwtExpiry: '24',
  defaultCommission: '10',
  cookieDuration: '30',
};

export default function AdminSettings() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['general']));
  const [values, setValues] = useState<Record<string, string>>(defaultValues);
  const [saving, setSaving] = useState<string | null>(null);
  const [testingEmail, setTestingEmail] = useState(false);

  const toggle = (id: string) => {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id); else next.add(id);
    setExpanded(next);
  };

  const handleSave = (sectionId: string) => {
    setSaving(sectionId);
    setTimeout(() => {
      setSaving(null);
      toast.success(`${sections.find((s) => s.id === sectionId)?.title} settings saved`);
    }, 800);
  };

  const handleTestEmail = () => {
    setTestingEmail(true);
    setTimeout(() => {
      setTestingEmail(false);
      toast.success('Test email sent successfully');
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-muted mt-1">Configure your application settings</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sections.map((section) => (
          <motion.div key={section.id} layout
            className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden">
            <button
              onClick={() => toggle(section.id)}
              className="flex items-center justify-between w-full p-5 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <section.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-semibold text-white">{section.title}</span>
              </div>
              {expanded.has(section.id) ? (
                <ChevronUp className="w-4 h-4 text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted" />
              )}
            </button>

            {expanded.has(section.id) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-white/5"
              >
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.fields.map((field) => (
                      <div key={field.key}
                        className={field.key === 'description' || field.key === 'jwtSecret' ? 'md:col-span-2' : ''}>
                        <label className="block text-xs font-medium text-muted mb-1.5">{field.label}</label>
                        <input
                          type={field.type}
                          value={values[field.key] || ''}
                          onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                          placeholder={field.placeholder}
                          className={cn(
                            'w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50',
                            field.type === 'color' ? 'h-10 px-2 cursor-pointer' : '',
                          )}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleSave(section.id)}
                      disabled={saving === section.id}
                      className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50"
                    >
                      {saving === section.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {saving === section.id ? 'Saving...' : 'Save'}
                    </button>
                    {section.id === 'smtp' && (
                      <button
                        onClick={handleTestEmail}
                        disabled={testingEmail}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50"
                      >
                        {testingEmail ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        {testingEmail ? 'Sending...' : 'Test Email'}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
