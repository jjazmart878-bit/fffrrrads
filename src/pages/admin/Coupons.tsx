import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit3,
  Trash2,
  X,
  Loader2,
  Search,
  Star,
  StarOff,
  Filter,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatDate } from '@/lib/utils';

interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: 'percentage' | 'flat';
  store: string;
  minOrder: number;
  used: number;
  max: number;
  expiresAt: string;
  featured: boolean;
  status: 'active' | 'expired';
}

const mockData: Coupon[] = Array.from({ length: 18 }, (_, i) => ({
  id: `cp-${i + 1}`,
  code: ['SAVE20', 'FLAT500', 'WELCOME10', 'FREESHIP', 'BONUS50', 'DEAL30',
    'VIP25', 'NEW15', 'SALE40', 'MEGA60', 'EXTRA5', 'PLUS20',
    'PRO10', 'ELITE50', 'PRIME25', 'GOLD30', 'SILVER15', 'BRONZE10'][i],
  discount: [20, 500, 10, 0, 50, 30, 25, 15, 40, 60, 5, 20, 10, 50, 25, 30, 15, 10][i],
  type: i % 3 === 0 ? 'flat' : 'percentage',
  store: ['Amazon', 'Flipkart', 'Myntra', 'Ajio', 'Nykaa'][i % 5],
  minOrder: Math.floor(Math.random() * 1000) + 99,
  used: Math.floor(Math.random() * 500),
  max: 1000,
  expiresAt: i % 4 === 0 ? '2024-01-15' : '2026-12-31',
  featured: i % 5 === 0,
  status: i % 4 === 0 ? 'expired' : 'active',
}));

const ITEMS_PER_PAGE = 8;

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>(mockData);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'expired' | 'featured'>('all');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    code: '', discount: 0, type: 'percentage' as const, store: '',
    minOrder: 0, max: 1000, expiresAt: '', status: 'active' as const, featured: false,
  });

  const filtered = coupons.filter((c) => {
    if (search && !c.code.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'active' && c.status !== 'active') return false;
    if (filter === 'expired' && c.status !== 'expired') return false;
    if (filter === 'featured' && !c.featured) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openCreate = () => {
    setEditing(null);
    setForm({ code: '', discount: 0, type: 'percentage', store: '', minOrder: 0, max: 1000, expiresAt: '', status: 'active', featured: false });
    setModalOpen(true);
  };

  const openEdit = (c: Coupon) => {
    setEditing(c);
    setForm({ code: c.code, discount: c.discount, type: c.type, store: c.store, minOrder: c.minOrder, max: c.max, expiresAt: c.expiresAt, status: c.status, featured: c.featured });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.code) return toast.error('Coupon code is required');
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        setCoupons((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form, used: c.used } : c)));
        toast.success('Coupon updated');
      } else {
        setCoupons((prev) => [{ id: `cp-${Date.now()}`, ...form, used: 0 }, ...prev]);
        toast.success('Coupon created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 600);
  };

  const handleDelete = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    toast.success('Coupon deleted');
    setDeleteId(null);
  };

  const toggleFeatured = (id: string) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, featured: !c.featured } : c)));
    const c = coupons.find((x) => x.id === id);
    toast.success(c?.featured ? 'Unmarked featured' : 'Marked as featured');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Coupons</h1>
          <p className="text-sm text-muted mt-1">{filtered.length} coupons</p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all">
          <Plus className="w-4 h-4" /> Add Coupon
        </button>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search coupons..."
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
          </div>
          {(['all', 'active', 'expired', 'featured'] as const).map((f) => (
            <button key={f} onClick={() => { setFilter(f); setPage(1); }}
              className={cn('px-3 py-2 text-sm rounded-xl transition-all capitalize',
                filter === f ? 'bg-primary text-white' : 'text-muted bg-white/5 hover:text-white hover:bg-white/10')}>
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">Code</th>
                <th className="text-left pb-3 font-medium">Discount</th>
                <th className="text-left pb-3 font-medium">Store</th>
                <th className="text-right pb-3 font-medium">Min Order</th>
                <th className="text-right pb-3 font-medium">Used/Max</th>
                <th className="text-left pb-3 font-medium">Expires</th>
                <th className="text-center pb-3 font-medium">Featured</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((c) => (
                <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-3">
                    <span className="text-white font-mono font-semibold text-xs bg-white/5 px-2 py-1 rounded-lg">{c.code}</span>
                  </td>
                  <td className="py-3">
                    <span className={cn('font-medium', c.type === 'percentage' ? 'text-primary-light' : 'text-emerald-400')}>
                      {c.type === 'percentage' ? `${c.discount}%` : `₹${c.discount}`}
                    </span>
                    <span className="text-[10px] text-muted ml-1">{c.type === 'percentage' ? 'OFF' : 'Flat'}</span>
                  </td>
                  <td className="py-3 text-muted">{c.store}</td>
                  <td className="py-3 text-right text-white">₹{c.minOrder.toLocaleString()}</td>
                  <td className="py-3 text-right">
                    <span className="text-white">{c.used.toLocaleString()}</span>
                    <span className="text-muted">/{c.max.toLocaleString()}</span>
                  </td>
                  <td className="py-3 text-muted text-xs">{formatDate(c.expiresAt)}</td>
                  <td className="py-3 text-center">
                    <button onClick={() => toggleFeatured(c.id)}>
                      {c.featured ? <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> : <StarOff className="w-4 h-4 text-muted" />}
                    </button>
                  </td>
                  <td className="py-3 text-center">
                    <span className={cn('inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full',
                      c.status === 'active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10')}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(c)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteId(c.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={9} className="py-12 text-center text-muted text-sm">No coupons found</td></tr>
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

      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">{editing ? 'Edit Coupon' : 'Add Coupon'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Coupon Code</label>
                  <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono uppercase" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Discount Value</label>
                  <input type="number" value={form.discount} onChange={(e) => setForm({ ...form, discount: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as 'percentage' | 'flat' })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
                    <option value="percentage">Percentage</option>
                    <option value="flat">Flat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Store</label>
                  <input value={form.store} onChange={(e) => setForm({ ...form, store: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Min Order (₹)</label>
                  <input type="number" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Max Uses</label>
                  <input type="number" value={form.max} onChange={(e) => setForm({ ...form, max: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Expiry Date</label>
                  <input type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'expired' })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={handleSave} disabled={saving || !form.code}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl disabled:opacity-50">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteId && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setDeleteId(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-lg font-semibold text-white mb-2">Delete Coupon</h3>
              <p className="text-sm text-muted mb-6">This action cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={() => handleDelete(deleteId)}
                  className="px-4 py-2 text-sm font-medium text-white bg-error hover:bg-red-600 rounded-xl">Delete</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
