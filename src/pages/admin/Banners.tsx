import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit3,
  Trash2,
  X,
  Loader2,
  Eye,
  EyeOff,
  Calendar,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
  type: 'homepage' | 'category' | 'offer' | 'popup';
  position: string;
  status: 'active' | 'inactive';
  startsAt: string;
  endsAt: string;
}

const mockData: Banner[] = [
  { id: 'bn-1', title: 'Summer Sale 2026', subtitle: 'Up to 60% off', imageUrl: 'https://via.placeholder.com/400x200/7C3AED/FFFFFF?text=Summer+Sale', linkUrl: '/products', type: 'homepage', position: 'hero', status: 'active', startsAt: '2026-05-01', endsAt: '2026-06-30' },
  { id: 'bn-2', title: 'New Arrivals', subtitle: 'Check out the latest', imageUrl: 'https://via.placeholder.com/400x200/8B5CF6/FFFFFF?text=New+Arrivals', linkUrl: '/products', type: 'homepage', position: 'sidebar', status: 'active', startsAt: '2026-05-15', endsAt: '2026-07-15' },
  { id: 'bn-3', title: 'Electronics Fest', subtitle: 'Best deals on gadgets', imageUrl: 'https://via.placeholder.com/400x200/5B21B6/FFFFFF?text=Electronics+Fest', linkUrl: '/categories/electronics', type: 'category', position: 'top', status: 'inactive', startsAt: '2026-04-01', endsAt: '2026-04-30' },
  { id: 'bn-4', title: 'Flash Sale', subtitle: '24 hours only!', imageUrl: 'https://via.placeholder.com/400x200/A78BFA/FFFFFF?text=Flash+Sale', linkUrl: '/products', type: 'popup', position: 'center', status: 'active', startsAt: '2026-05-20', endsAt: '2026-05-21' },
  { id: 'bn-5', title: 'Special Offer', subtitle: 'Limited time deal', imageUrl: 'https://via.placeholder.com/400x200/7C3AED/FFFFFF?text=Special+Offer', linkUrl: '/coupons', type: 'offer', position: 'bottom', status: 'active', startsAt: '2026-05-10', endsAt: '2026-06-10' },
];

const typeColors: Record<string, string> = {
  homepage: 'bg-primary/20 text-primary-light',
  category: 'bg-emerald-500/10 text-emerald-400',
  offer: 'bg-amber-500/10 text-amber-400',
  popup: 'bg-rose-500/10 text-rose-400',
};

export default function AdminBanners() {
  const [banners, setBanners] = useState<Banner[]>(mockData);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', subtitle: '', imageUrl: '', linkUrl: '',
    type: 'homepage' as const, position: 'hero', status: 'active' as const,
    startsAt: '', endsAt: '',
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ title: '', subtitle: '', imageUrl: '', linkUrl: '', type: 'homepage', position: 'hero', status: 'active', startsAt: '', endsAt: '' });
    setModalOpen(true);
  };

  const openEdit = (b: Banner) => {
    setEditing(b);
    setForm({ title: b.title, subtitle: b.subtitle, imageUrl: b.imageUrl, linkUrl: b.linkUrl, type: b.type, position: b.position, status: b.status, startsAt: b.startsAt, endsAt: b.endsAt });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title) return toast.error('Title is required');
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        setBanners((prev) => prev.map((b) => (b.id === editing.id ? { ...b, ...form } : b)));
        toast.success('Banner updated');
      } else {
        setBanners((prev) => [{ id: `bn-${Date.now()}`, ...form }, ...prev]);
        toast.success('Banner created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 600);
  };

  const handleDelete = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    toast.success('Banner deleted');
    setDeleteId(null);
  };

  const toggleStatus = (id: string) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b)));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Banners</h1>
          <p className="text-sm text-muted mt-1">{banners.length} banners</p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all">
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {banners.map((banner) => (
          <motion.div key={banner.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden group">
            <div className="relative">
              <img src={banner.imageUrl} alt={banner.title}
                className="w-full h-40 object-cover bg-card-hover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', typeColors[banner.type])}>
                  {banner.type}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <button onClick={() => toggleStatus(banner.id)}
                  className={cn('p-1.5 rounded-lg transition-all',
                    banner.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-muted')}>
                  {banner.status === 'active' ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-sm font-semibold text-white">{banner.title}</h3>
                {banner.subtitle && <p className="text-xs text-white/70 mt-0.5">{banner.subtitle}</p>}
              </div>
            </div>
            <div className="p-3 space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <Calendar className="w-3 h-3" />
                <span>{banner.startsAt} → {banner.endsAt}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted">Pos: {banner.position}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(banner)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setDeleteId(banner.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {banners.length === 0 && (
        <div className="text-center py-16 text-muted">
          <p className="text-sm">No banners yet. Create your first banner.</p>
        </div>
      )}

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
                <h2 className="text-lg font-semibold text-white">{editing ? 'Edit Banner' : 'Add Banner'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Title</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Subtitle</label>
                  <input value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Image URL</label>
                  <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Link URL</label>
                  <input value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Banner['type'] })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
                    <option value="homepage">Homepage</option>
                    <option value="category">Category</option>
                    <option value="offer">Offer</option>
                    <option value="popup">Popup</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Position</label>
                  <input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Start Date</label>
                  <input type="date" value={form.startsAt} onChange={(e) => setForm({ ...form, startsAt: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">End Date</label>
                  <input type="date" value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={handleSave} disabled={saving || !form.title}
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
              <h3 className="text-lg font-semibold text-white mb-2">Delete Banner</h3>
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
