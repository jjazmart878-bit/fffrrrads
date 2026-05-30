import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Calendar,
  Download,
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClickRecord {
  id: string;
  product: string;
  store: string;
  date: string;
  time: string;
  ip: string;
  status: string;
}

const mockClicks: ClickRecord[] = Array.from({ length: 48 }, (_, i) => ({
  id: `click-${i + 1}`,
  product: [
    'Sony WH-1000XM5', 'iPhone 16 Pro Max', 'MacBook Air M4', 'Samsung Galaxy S25',
    'Nike Air Max', 'Dyson V15 Detect', 'LG OLED C4 65"', 'OnePlus 13',
    'Sony A7 IV', 'Bose QC Ultra', 'iPad Pro M4', 'ASUS ROG Zephyrus',
  ][i % 12],
  store: ['Amazon', 'Flipkart', 'Myntra', 'Ajio'][i % 4],
  date: `2026-05-${String(Math.min(28 - (i % 28), 28)).padStart(2, '0')}`,
  time: `${String(10 + (i % 12)).padStart(2, '0')}:${String((i * 17) % 60).padStart(2, '0')}`,
  ip: `103.${(i * 23) % 255}.${(i * 47) % 255}.${(i * 71) % 255}`,
  status: ['Converted', 'Pending', 'Expired'][i % 3],
}));

const statusColors: Record<string, string> = {
  Converted: 'bg-success/10 text-success border-success/20',
  Pending: 'bg-warning/10 text-warning border-warning/20',
  Expired: 'bg-error/10 text-error border-error/20',
};

const ITEMS_PER_PAGE = 10;

export default function ClickHistory() {
  const [search, setSearch] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  const filtered = mockClicks.filter((click) => {
    const matchesSearch =
      click.product.toLowerCase().includes(search.toLowerCase()) ||
      click.store.toLowerCase().includes(search.toLowerCase());
    const matchesFrom = dateFrom ? click.date >= dateFrom : true;
    const matchesTo = dateTo ? click.date <= dateTo : true;
    return matchesSearch && matchesFrom && matchesTo;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const maskIp = (ip: string) => {
    const parts = ip.split('.');
    return `${parts[0]}.${parts[1]}.***.***`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Click History</h1>
          <p className="text-muted mt-1">Track all your affiliate link clicks</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-muted hover:text-white hover:bg-white/10 transition-all">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by product or store..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
              className="pl-10 pr-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50 transition-all [color-scheme:dark]"
            />
          </div>
          <span className="text-muted text-xs">to</span>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
              className="pl-10 pr-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50 transition-all [color-scheme:dark]"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="text-left px-5 py-3.5 text-muted font-medium">Product</th>
                <th className="text-left px-5 py-3.5 text-muted font-medium">Store</th>
                <th className="text-left px-5 py-3.5 text-muted font-medium">Date / Time</th>
                <th className="text-left px-5 py-3.5 text-muted font-medium">IP Address</th>
                <th className="text-left px-5 py-3.5 text-muted font-medium">Status</th>
              </tr>
            </thead>
            <motion.tbody
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {paginated.map((click) => (
                <motion.tr
                  key={click.id}
                  variants={rowVariants}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                        <MousePointerClick className="w-4 h-4 text-primary-light" />
                      </div>
                      <span className="text-white font-medium">{click.product}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{click.store}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-white">{click.date}</span>
                    <span className="text-muted ml-1.5 text-xs">{click.time}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <code className="text-xs text-muted bg-white/5 px-2 py-1 rounded-lg">
                      {maskIp(click.ip)}
                    </code>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border',
                        statusColors[click.status],
                      )}
                    >
                      {click.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <MousePointerClick className="w-12 h-12 text-muted mb-4 opacity-50" />
            <p className="text-muted">No clicks found</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">
            Showing {(page - 1) * ITEMS_PER_PAGE + 1}-
            {Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-muted hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const start = Math.max(1, page - 2);
              const p = start + i;
              if (p > totalPages) return null;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-9 h-9 rounded-lg text-sm font-medium transition-all',
                    p === page
                      ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20'
                      : 'bg-white/5 border border-white/10 text-muted hover:text-white hover:bg-white/10',
                  )}
                >
                  {p}
                </button>
              );
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-muted hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
