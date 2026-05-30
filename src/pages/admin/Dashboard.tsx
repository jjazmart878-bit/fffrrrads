import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  MousePointerClick,
  TrendingUp,
  IndianRupee,
  Plus,
  RefreshCw,
  Download,
  ExternalLink,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';

const stats = [
  { label: 'Total Products', value: 1248, icon: Package, change: '+12%', color: 'from-blue-500 to-cyan-500' },
  { label: 'Total Clicks', value: 84293, icon: MousePointerClick, change: '+8.2%', color: 'from-purple-500 to-pink-500' },
  { label: "Today's Clicks", value: 1247, icon: TrendingUp, change: '+3.1%', color: 'from-emerald-500 to-teal-500' },
  { label: 'Monthly Revenue', value: 284500, icon: IndianRupee, change: '+18.7%', color: 'from-amber-500 to-orange-500', isCurrency: true },
];

const dailyClicks = [
  { day: 'Mon', clicks: 420 },
  { day: 'Tue', clicks: 380 },
  { day: 'Wed', clicks: 510 },
  { day: 'Thu', clicks: 460 },
  { day: 'Fri', clicks: 590 },
  { day: 'Sat', clicks: 670 },
  { day: 'Sun', clicks: 540 },
];

const revenueByStore = [
  { store: 'Amazon', revenue: 125000 },
  { store: 'Flipkart', revenue: 98000 },
  { store: 'Myntra', revenue: 76000 },
  { store: 'Ajio', revenue: 52000 },
  { store: 'Nykaa', revenue: 41000 },
];

const topProducts = [
  { rank: 1, image: 'https://via.placeholder.com/48', title: 'Wireless Bluetooth Headphones', clicks: 3420, revenue: 284000 },
  { rank: 2, image: 'https://via.placeholder.com/48', title: 'Smart Watch Pro Max', clicks: 2890, revenue: 198000 },
  { rank: 3, image: 'https://via.placeholder.com/48', title: 'Portable Power Bank 20K', clicks: 2560, revenue: 167000 },
  { rank: 4, image: 'https://via.placeholder.com/48', title: 'Noise Cancelling Earbuds', clicks: 2340, revenue: 189000 },
  { rank: 5, image: 'https://via.placeholder.com/48', title: '4K Action Camera', clicks: 1980, revenue: 156000 },
];

const recentActivity = [
  { action: 'New product added', user: 'Admin', time: '2m ago' },
  { action: 'Product sync completed', user: 'System', time: '15m ago' },
  { action: 'New user registered', user: 'John D.', time: '32m ago' },
  { action: 'Coupon expired', user: 'System', time: '1h ago' },
  { action: 'Category updated', user: 'Admin', time: '2h ago' },
  { action: 'Banner deactivated', user: 'Admin', time: '3h ago' },
  { action: 'Blog post published', user: 'Editor', time: '4h ago' },
  { action: 'Revenue target updated', user: 'Admin', time: '5h ago' },
  { action: 'Network disconnected', user: 'System', time: '6h ago' },
  { action: 'New affiliate signup', user: 'Sarah K.', time: '8h ago' },
];

function AnimatedCounter({ value, isCurrency }: { value: number; isCurrency?: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{isCurrency ? formatCurrency(count) : count.toLocaleString()}</span>;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6', className)}>
      {children}
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-muted mt-1">Welcome back, Admin. Here's your overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Product</span>
          </button>
          <button className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <GlassCard key={s.label}>
            <div className="flex items-start justify-between mb-3">
              <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center', s.color)}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                {s.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white mb-1">
              <AnimatedCounter value={s.value} isCurrency={s.isCurrency} />
            </p>
            <p className="text-xs text-muted">{s.label}</p>
          </GlassCard>
        ))}
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-sm font-semibold text-white mb-4">Daily Clicks (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyClicks}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: '#111118',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#7C3AED"
                strokeWidth={2}
                dot={{ fill: '#7C3AED', strokeWidth: 0, r: 4 }}
                activeDot={{ fill: '#A78BFA', strokeWidth: 0, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white mb-4">Revenue by Store</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueByStore}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="store" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: '#111118',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="revenue" fill="#7C3AED" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Top Products</h3>
            <Link to="/admin/products" className="text-xs text-primary hover:text-primary-light transition-colors flex items-center gap-1">
              View All <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                  <th className="text-left pb-3 font-medium">#</th>
                  <th className="text-left pb-3 font-medium">Product</th>
                  <th className="text-right pb-3 font-medium">Clicks</th>
                  <th className="text-right pb-3 font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p) => (
                  <tr key={p.rank} className="border-b border-white/5 last:border-0">
                    <td className="py-3 text-muted">{p.rank}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.title} className="w-8 h-8 rounded-lg object-cover bg-card-hover" />
                        <span className="text-white font-medium truncate max-w-[200px]">{p.title}</span>
                      </div>
                    </td>
                    <td className="py-3 text-right text-white">{p.clicks.toLocaleString()}</td>
                    <td className="py-3 text-right text-emerald-400 font-medium">{formatCurrency(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{a.action}</p>
                  <p className="text-xs text-muted">{a.user} &middot; {a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/admin/products"
          className="flex items-center gap-3 p-4 bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl hover:bg-card-hover transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Plus className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white group-hover:text-primary-light transition-colors">Add Product</p>
            <p className="text-xs text-muted">Create a new product listing</p>
          </div>
        </Link>
        <button className="flex items-center gap-3 p-4 bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl hover:bg-card-hover transition-all group text-left">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <RefreshCw className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">Run Sync</p>
            <p className="text-xs text-muted">Sync affiliate networks</p>
          </div>
        </button>
        <button className="flex items-center gap-3 p-4 bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl hover:bg-card-hover transition-all group text-left">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Download className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">Export Report</p>
            <p className="text-xs text-muted">Download analytics report</p>
          </div>
        </button>
      </motion.div>
    </motion.div>
  );
}
