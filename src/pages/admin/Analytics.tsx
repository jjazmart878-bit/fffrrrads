import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieChartIcon,
  Download,
  Calendar,
  ArrowUpDown,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { cn } from '@/lib/utils';

const dailyClicks30 = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  clicks: Math.floor(Math.random() * 800) + 200,
}));

const monthlyRevenue = [
  { month: 'Jan', revenue: 185000 }, { month: 'Feb', revenue: 195000 },
  { month: 'Mar', revenue: 210000 }, { month: 'Apr', revenue: 225000 },
  { month: 'May', revenue: 240000 }, { month: 'Jun', revenue: 255000 },
  { month: 'Jul', revenue: 270000 }, { month: 'Aug', revenue: 285000 },
  { month: 'Sep', revenue: 300000 }, { month: 'Oct', revenue: 315000 },
  { month: 'Nov', revenue: 330000 }, { month: 'Dec', revenue: 350000 },
];

const trafficByNetwork = [
  { name: 'Amazon', value: 45 },
  { name: 'Flipkart', value: 25 },
  { name: 'Myntra', value: 15 },
  { name: 'Nykaa', value: 10 },
  { name: 'Others', value: 5 },
];

const topProductsByClicks = Array.from({ length: 10 }, (_, i) => ({
  name: `Product ${i + 1}`,
  clicks: Math.floor(Math.random() * 5000) + 1000,
}));

const storePerformance = [
  { store: 'Amazon', sales: 245000, conversions: 12.5 },
  { store: 'Flipkart', sales: 189000, conversions: 10.2 },
  { store: 'Myntra', sales: 156000, conversions: 8.7 },
  { store: 'Ajio', sales: 98000, conversions: 7.3 },
  { store: 'Nykaa', sales: 87000, conversions: 9.1 },
];

const trafficOverview = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  visitors: Math.floor(Math.random() * 50000) + 20000,
  pageviews: Math.floor(Math.random() * 150000) + 50000,
}));

const COLORS = ['#7C3AED', '#A78BFA', '#8B5CF6', '#6D28D9', '#5B21B6'];

const chartTooltipStyle = {
  background: '#111118',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  fontSize: '13px',
};

function ChartCard({ title, icon: Icon, children, className, onExport }: {
  title: string;
  icon: typeof BarChart3;
  children: React.ReactNode;
  className?: string;
  onExport?: () => void;
}) {
  return (
    <div className={cn('bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary-light" />
          <h3 className="text-sm font-semibold text-white">{title}</h3>
        </div>
        <button onClick={onExport} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all">
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
      {children}
    </div>
  );
}

export default function AdminAnalytics() {
  const [dateRange, setDateRange] = useState('30d');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-sm text-muted mt-1">Track your affiliate performance metrics</p>
        </div>
        <div className="flex items-center gap-2 bg-card/60 backdrop-blur-xl border border-white/5 rounded-xl p-1">
          {['7d', '30d', '90d', '1y'].map((d) => (
            <button key={d} onClick={() => setDateRange(d)}
              className={cn('px-3 py-1.5 text-xs font-medium rounded-lg transition-all',
                dateRange === d ? 'bg-primary text-white' : 'text-muted hover:text-white')}>
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Daily Clicks (30 Days)" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyClicks30}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#6B7280" fontSize={11} interval={4} />
              <YAxis stroke="#6B7280" fontSize={11} />
              <Tooltip contentStyle={chartTooltipStyle} labelStyle={{ color: '#fff' }} />
              <Line type="monotone" dataKey="clicks" stroke="#7C3AED" strokeWidth={2}
                dot={false} activeDot={{ fill: '#A78BFA', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Revenue (12 Months)" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={11} />
              <YAxis stroke="#6B7280" fontSize={11} />
              <Tooltip contentStyle={chartTooltipStyle} labelStyle={{ color: '#fff' }} />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2}
                dot={false} activeDot={{ fill: '#34D399', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Traffic by Affiliate Network" icon={PieChartIcon}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={trafficByNetwork} cx="50%" cy="50%" innerRadius={70} outerRadius={110}
                paddingAngle={4} dataKey="value" stroke="none">
                {trafficByNetwork.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend
                formatter={(value) => <span style={{ color: '#9CA3AF', fontSize: '12px' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top 10 Products by Clicks" icon={BarChart3}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProductsByClicks} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" stroke="#6B7280" fontSize={11} />
              <YAxis dataKey="name" type="category" stroke="#6B7280" fontSize={10} width={80} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="clicks" fill="#7C3AED" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Store Performance" icon={BarChart3}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={storePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="store" stroke="#6B7280" fontSize={11} />
              <YAxis stroke="#6B7280" fontSize={11} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="sales" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Traffic Overview" icon={ArrowUpDown}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficOverview}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={11} />
              <YAxis stroke="#6B7280" fontSize={11} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Area type="monotone" dataKey="visitors" stackId="1" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.2} />
              <Area type="monotone" dataKey="pageviews" stackId="2" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.2} />
              <Legend
                formatter={(value) => <span style={{ color: '#9CA3AF', fontSize: '12px' }}>{value}</span>}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </motion.div>
  );
}
