import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  RefreshCw,
  Loader2,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatRelativeTime } from '@/lib/utils';

interface SyncLog {
  id: string;
  startTime: string;
  endTime: string | null;
  network: string;
  status: 'running' | 'success' | 'failed';
  productsSynced: number;
  failedCount: number;
  error: string | null;
}

const mockLogs: SyncLog[] = Array.from({ length: 20 }, (_, i) => ({
  id: `sync-${i + 1}`,
  startTime: new Date(Date.now() - i * 3600000 * 3).toISOString(),
  endTime: i === 0 ? null : new Date(Date.now() - i * 3600000 * 3 + 60000).toISOString(),
  network: ['Amazon', 'Flipkart', 'Myntra', 'Nykaa'][i % 4],
  status: i === 0 ? 'running' : i % 5 === 0 ? 'failed' : 'success',
  productsSynced: Math.floor(Math.random() * 500) + 50,
  failedCount: Math.floor(Math.random() * 5),
  error: i % 5 === 0 ? 'API rate limit exceeded' : null,
}));

const ITEMS_PER_PAGE = 8;

export default function AdminSyncLogs() {
  const [logs, setLogs] = useState<SyncLog[]>(mockLogs);
  const [networkFilter, setNetworkFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const hasRunning = logs.some((l) => l.status === 'running');
    if (hasRunning) {
      intervalRef.current = setInterval(() => {
        setLogs((prev) => [...prev]);
      }, 3000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [logs]);

  const filtered = logs.filter((l) => {
    if (networkFilter && l.network !== networkFilter) return false;
    if (statusFilter && l.status !== statusFilter) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const runSync = () => {
    setRunning(true);
    const newLog: SyncLog = {
      id: `sync-${Date.now()}`,
      startTime: new Date().toISOString(),
      endTime: null,
      network: 'Manual',
      status: 'running',
      productsSynced: 0,
      failedCount: 0,
      error: null,
    };
    setLogs((prev) => [newLog, ...prev]);
    toast.success('Sync started');

    setTimeout(() => {
      const success = Math.random() > 0.2;
      setLogs((prev) =>
        prev.map((l) =>
          l.id === newLog.id
            ? {
                ...l,
                endTime: new Date().toISOString(),
                status: success ? 'success' : 'failed',
                productsSynced: success ? Math.floor(Math.random() * 300) + 100 : 0,
                failedCount: success ? 0 : Math.floor(Math.random() * 10) + 1,
                error: success ? null : 'Connection timeout',
              }
            : l,
        ),
      );
      toast.success(success ? 'Sync completed successfully' : 'Sync failed');
      setRunning(false);
    }, 4000);
  };

  const clearLogs = () => {
    setLogs([]);
    toast.success('Logs cleared');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Sync Logs</h1>
          <p className="text-sm text-muted mt-1">{filtered.length} sync records</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={clearLogs}
            className="flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">
            <Trash2 className="w-4 h-4" /> Clear Logs
          </button>
          <button onClick={runSync} disabled={running}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50">
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            {running ? 'Syncing...' : 'Run Manual Sync'}
          </button>
        </div>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-3">
          <select value={networkFilter} onChange={(e) => { setNetworkFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
            <option value="">All Networks</option>
            <option value="Amazon">Amazon</option>
            <option value="Flipkart">Flipkart</option>
            <option value="Myntra">Myntra</option>
            <option value="Nykaa">Nykaa</option>
            <option value="Manual">Manual</option>
          </select>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
            <option value="">All Status</option>
            <option value="running">Running</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">Start Time</th>
                <th className="text-left pb-3 font-medium">End Time</th>
                <th className="text-left pb-3 font-medium">Network</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Synced</th>
                <th className="text-right pb-3 font-medium">Failed</th>
                <th className="text-left pb-3 font-medium">Error</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((log) => (
                <motion.tr key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-3 text-white text-xs">{formatRelativeTime(log.startTime)}</td>
                  <td className="py-3 text-muted text-xs">{log.endTime ? formatRelativeTime(log.endTime) : '—'}</td>
                  <td className="py-3 text-muted">{log.network}</td>
                  <td className="py-3 text-center">
                    <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full',
                      log.status === 'running' ? 'text-primary-light bg-primary/10' :
                      log.status === 'success' ? 'text-emerald-400 bg-emerald-500/10' :
                      'text-rose-400 bg-rose-500/10')}>
                      {log.status === 'running' ? <Loader2 className="w-3 h-3 animate-spin" /> :
                       log.status === 'success' ? <CheckCircle2 className="w-3 h-3" /> :
                       <XCircle className="w-3 h-3" />}
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 text-right text-white">{log.productsSynced.toLocaleString()}</td>
                  <td className="py-3 text-right">
                    <span className={log.failedCount > 0 ? 'text-rose-400' : 'text-muted'}>
                      {log.failedCount}
                    </span>
                  </td>
                  <td className="py-3 text-xs text-rose-400 max-w-[150px] truncate">{log.error || '—'}</td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={7} className="py-12 text-center text-muted text-sm">No sync logs found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-muted">Page {page} of {totalPages}</span>
            <div className="flex items-center gap-1">
              <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)}
                  className={cn('w-7 h-7 text-xs rounded-lg', n === page ? 'bg-primary text-white' : 'text-muted hover:text-white hover:bg-white/5')}>{n}</button>
              ))}
              <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
