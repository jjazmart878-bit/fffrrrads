import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Wifi,
  WifiOff,
  Settings,
  X,
  Loader2,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatRelativeTime } from '@/lib/utils';

interface Network {
  id: string;
  name: string;
  logo: string;
  connected: boolean;
  apiConfigured: boolean;
  lastSync: string;
  apiKey: string;
  apiSecret: string;
  baseUrl: string;
}

const mockData: Network[] = [
  { id: 'net-1', name: 'Amazon Associates', logo: 'https://via.placeholder.com/48/FF9900/FFFFFF?text=A', connected: true, apiConfigured: true, lastSync: new Date(Date.now() - 3600000 * 2).toISOString(), apiKey: 'amz_key_***', apiSecret: 'amz_secret_***', baseUrl: 'https://api.amazon.com/associates' },
  { id: 'net-2', name: 'Flipkart Affiliate', logo: 'https://via.placeholder.com/48/2874F0/FFFFFF?text=F', connected: true, apiConfigured: true, lastSync: new Date(Date.now() - 3600000 * 5).toISOString(), apiKey: 'flp_key_***', apiSecret: 'flp_secret_***', baseUrl: 'https://api.flipkart.net/affiliate' },
  { id: 'net-3', name: 'Myntra Partner', logo: 'https://via.placeholder.com/48/E40046/FFFFFF?text=M', connected: false, apiConfigured: false, lastSync: '', apiKey: '', apiSecret: '', baseUrl: '' },
  { id: 'net-4', name: 'Nykaa Network', logo: 'https://via.placeholder.com/48/FC2779/FFFFFF?text=N', connected: true, apiConfigured: false, lastSync: new Date(Date.now() - 86400000 * 2).toISOString(), apiKey: 'nyk_key_***', apiSecret: '', baseUrl: 'https://api.nykaa.com/affiliate' },
];

export default function AdminNetworks() {
  const [networks, setNetworks] = useState<Network[]>(mockData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Network | null>(null);
  const [testing, setTesting] = useState(false);
  const [syncing, setSyncing] = useState<string | null>(null);
  const [form, setForm] = useState({ apiKey: '', apiSecret: '', baseUrl: '' });

  const openConfig = (net: Network) => {
    setEditing(net);
    setForm({ apiKey: net.apiKey, apiSecret: net.apiSecret, baseUrl: net.baseUrl });
    setModalOpen(true);
  };

  const handleSaveConfig = () => {
    if (!editing) return;
    setNetworks((prev) => prev.map((n) => (n.id === editing.id ? { ...n, apiKey: form.apiKey, apiSecret: form.apiSecret, baseUrl: form.baseUrl, apiConfigured: !!(form.apiKey && form.apiSecret) } : n)));
    toast.success('API configuration saved');
    setModalOpen(false);
  };

  const toggleConnection = (id: string) => {
    setNetworks((prev) => prev.map((n) => (n.id === id ? { ...n, connected: !n.connected } : n)));
    const n = networks.find((x) => x.id === id);
    toast.success(n?.connected ? 'Disconnected' : 'Connected');
  };

  const testConnection = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      const success = Math.random() > 0.3;
      toast.success(success ? 'Connection successful!' : 'Connection failed');
    }, 2000);
  };

  const syncNow = (id: string) => {
    setSyncing(id);
    setTimeout(() => {
      setNetworks((prev) => prev.map((n) => (n.id === id ? { ...n, lastSync: new Date().toISOString() } : n)));
      setSyncing(null);
      toast.success('Sync completed');
    }, 3000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Affiliate Networks</h1>
        <p className="text-sm text-muted mt-1">Manage API connections to affiliate networks</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {networks.map((net) => (
          <motion.div key={net.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img src={net.logo} alt={net.name} className="w-12 h-12 rounded-xl object-cover bg-card-hover" />
                <div>
                  <h3 className="text-base font-semibold text-white">{net.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn('flex items-center gap-1 text-[11px] font-medium',
                      net.connected ? 'text-emerald-400' : 'text-muted')}>
                      {net.connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                      {net.connected ? 'Connected' : 'Disconnected'}
                    </span>
                    <span className="text-muted">·</span>
                    <span className={cn('text-[11px] font-medium',
                      net.apiConfigured ? 'text-emerald-400' : 'text-amber-400')}>
                      {net.apiConfigured ? 'API Configured' : 'API Missing'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => toggleConnection(net.id)}
                className={cn('relative w-10 h-5 rounded-full transition-all',
                  net.connected ? 'bg-emerald-500' : 'bg-white/10')}
              >
                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all',
                  net.connected ? 'left-5' : 'left-0.5')} />
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-muted">
              {net.lastSync ? (
                <>
                  <Clock className="w-3 h-3" />
                  <span>Last sync: {formatRelativeTime(net.lastSync)}</span>
                </>
              ) : (
                <span className="text-amber-400">Never synced</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => openConfig(net)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-sm text-muted hover:text-white rounded-xl transition-all">
                <Settings className="w-3.5 h-3.5" />
                Configure API
              </button>
              <button onClick={() => syncNow(net.id)} disabled={syncing === net.id || !net.connected}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-sm text-primary-light rounded-xl transition-all disabled:opacity-30">
                {syncing === net.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                {syncing === net.id ? 'Syncing...' : 'Sync Now'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {modalOpen && editing && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <img src={editing.logo} alt={editing.name} className="w-8 h-8 rounded-lg" />
                  <h2 className="text-lg font-semibold text-white">{editing.name} API</h2>
                </div>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">API Key</label>
                  <input value={form.apiKey} onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">API Secret</label>
                  <input value={form.apiSecret} onChange={(e) => setForm({ ...form, apiSecret: e.target.value })}
                    type="password"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Base URL</label>
                  <input value={form.baseUrl} onChange={(e) => setForm({ ...form, baseUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono" />
                </div>
                <button onClick={testConnection} disabled={testing}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-sm text-white rounded-xl transition-all">
                  {testing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ExternalLink className="w-4 h-4" />}
                  {testing ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={handleSaveConfig}
                  className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-xl">Save Configuration</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
