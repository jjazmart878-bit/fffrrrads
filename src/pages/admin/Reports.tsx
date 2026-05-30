import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  Download,
  FileJson,
  FileText,
  Calendar,
  Clock,
  RefreshCw,
  Plus,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatDate } from '@/lib/utils';

type ReportType = 'clicks' | 'revenue' | 'products';
type FormatType = 'json' | 'csv' | 'pdf';

const recentReports = [
  { id: 'r1', name: 'Monthly Clicks Report', type: 'clicks' as const, format: 'csv' as const, date: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'r2', name: 'Revenue Summary', type: 'revenue' as const, format: 'pdf' as const, date: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: 'r3', name: 'Product Performance', type: 'products' as const, format: 'json' as const, date: new Date(Date.now() - 86400000 * 7).toISOString() },
];

const previewData = [
  { name: 'Wireless Headphones', clicks: 3420, revenue: 284000, conversion: 3.2 },
  { name: 'Smart Watch Pro', clicks: 2890, revenue: 198000, conversion: 2.8 },
  { name: 'Power Bank 20K', clicks: 2560, revenue: 167000, conversion: 4.1 },
  { name: 'Noise Cancelling Earbuds', clicks: 2340, revenue: 189000, conversion: 3.5 },
  { name: '4K Action Camera', clicks: 1980, revenue: 156000, conversion: 2.9 },
];

export default function AdminReports() {
  const [reportType, setReportType] = useState<ReportType>('clicks');
  const [format, setFormat] = useState<FormatType>('csv');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      toast.success(`Report generated as ${format.toUpperCase()}`);
    }, 2000);
  };

  const handleDownload = () => {
    toast.success(`Downloading ${format.toUpperCase()} report...`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Reports</h1>
        <p className="text-sm text-muted mt-1">Generate and download analytics reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-semibold text-white">Generate Report</h3>

            <div>
              <label className="block text-xs font-medium text-muted mb-2">Report Type</label>
              <div className="flex gap-2">
                {(['clicks', 'revenue', 'products'] as const).map((t) => (
                  <button key={t} onClick={() => setReportType(t)}
                    className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-all',
                      reportType === t ? 'bg-primary text-white' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10')}>
                    {t === 'clicks' ? <FileText className="w-4 h-4" /> :
                     t === 'revenue' ? <FileSpreadsheet className="w-4 h-4" /> :
                     <FileJson className="w-4 h-4" />}
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-2">Format</label>
              <div className="flex gap-2">
                {(['json', 'csv', 'pdf'] as const).map((f) => (
                  <button key={f} onClick={() => setFormat(f)}
                    className={cn('px-4 py-2 rounded-xl text-sm font-medium uppercase transition-all',
                      format === f ? 'bg-primary text-white' : 'bg-white/5 text-muted hover:text-white hover:bg-white/10')}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">From Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">To Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleGenerate} disabled={generating}
                className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50">
                {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {generating ? 'Generating...' : 'Generate'}
              </button>
              <button onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-all">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Report Preview</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                    <th className="text-left pb-3 font-medium">Product</th>
                    <th className="text-right pb-3 font-medium">Clicks</th>
                    <th className="text-right pb-3 font-medium">Revenue</th>
                    <th className="text-right pb-3 font-medium">Conv. Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((row, i) => (
                    <tr key={i} className="border-b border-white/5 last:border-0">
                      <td className="py-3 text-white">{row.name}</td>
                      <td className="py-3 text-right text-white">{row.clicks.toLocaleString()}</td>
                      <td className="py-3 text-right text-emerald-400">₹{row.revenue.toLocaleString()}</td>
                      <td className="py-3 text-right text-muted">{row.conversion}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Recent Reports</h3>
            <div className="space-y-3">
              {recentReports.map((r) => (
                <div key={r.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-primary-light" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{r.name}</p>
                    <div className="flex items-center gap-2 text-[11px] text-muted">
                      <span className="uppercase">{r.format}</span>
                      <span>·</span>
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(r.date)}</span>
                    </div>
                  </div>
                  <button className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {recentReports.length === 0 && (
                <p className="text-sm text-muted text-center py-4">No recent reports</p>
              )}
            </div>
          </div>

          <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Schedule Report</h3>
            <p className="text-sm text-muted mb-4">Automate report generation on a schedule.</p>
            <button className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-all">
              Configure Schedule
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
