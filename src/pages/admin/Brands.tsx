import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Edit3,
  Trash2,
  X,
  Loader2,
  Search,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, generateSlug } from '@/lib/utils';

interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  productCount: number;
  status: 'active' | 'inactive';
}

const mockData: Brand[] = [
  { id: 'br-1', name: 'Apple', slug: 'apple', logoUrl: 'https://via.placeholder.com/32', productCount: 89, status: 'active' },
  { id: 'br-2', name: 'Samsung', slug: 'samsung', logoUrl: 'https://via.placeholder.com/32', productCount: 124, status: 'active' },
  { id: 'br-3', name: 'Sony', slug: 'sony', logoUrl: 'https://via.placeholder.com/32', productCount: 56, status: 'active' },
  { id: 'br-4', name: 'LG', slug: 'lg', logoUrl: 'https://via.placeholder.com/32', productCount: 34, status: 'inactive' },
  { id: 'br-5', name: 'Boat', slug: 'boat', logoUrl: 'https://via.placeholder.com/32', productCount: 67, status: 'active' },
  { id: 'br-6', name: 'Noise', slug: 'noise', logoUrl: 'https://via.placeholder.com/32', productCount: 23, status: 'active' },
];

const ITEMS_PER_PAGE = 6;

export default function AdminBrands() {
  const [brands, setBrands] = useState<Brand[]>(mockData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', logoUrl: '', status: 'active' as const });

  const filtered = brands.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', slug: '', logoUrl: '', status: 'active' });
    setModalOpen(true);
  };

  const openEdit = (brand: Brand) => {
    setEditing(brand);
    setForm({ name: brand.name, slug: brand.slug, logoUrl: brand.logoUrl, status: brand.status });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name) return toast.error('Name is required');
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        setBrands((prev) => prev.map((b) => (b.id === editing.id ? { ...b, ...form } : b)));
        toast.success('Brand updated');
      } else {
        setBrands((prev) => [{ id: `br-${Date.now()}`, ...form, productCount: 0 }, ...prev]);
        toast.success('Brand created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 600);
  };

  const handleDelete = (id: string) => {
    setBrands((prev) => prev.filter((b) => b.id !== id));
    toast.success('Brand deleted');
    setDeleteId(null);
  };

  const toggleStatus = (id: string) => {
    setBrands((prev) => prev.map((b) => (b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b)));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Brands</h1>
          <p className="text-sm text-muted mt-1">{filtered.length} brands</p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all">
          <Plus className="w-4 h-4" /> Add Brand
        </button>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search brands..."
            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">Brand</th>
                <th className="text-left pb-3 font-medium">Slug</th>
                <th className="text-right pb-3 font-medium">Products</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((brand) => (
                <motion.tr key={brand.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={brand.logoUrl} alt={brand.name} className="w-8 h-8 rounded-lg object-cover bg-card-hover" />
                      <span className="text-white font-medium">{brand.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-muted font-mono text-xs">{brand.slug}</td>
                  <td className="py-3 text-right text-white">{brand.productCount}</td>
                  <td className="py-3 text-center">
                    <button onClick={() => toggleStatus(brand.id)}
                      className={cn('inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full transition-all',
                        brand.status === 'active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-muted bg-white/5')}>
                      {brand.status === 'active' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {brand.status}
                    </button>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(brand)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteId(brand.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={5} className="py-12 text-center text-muted text-sm">No brands found</td></tr>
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
                  className={cn('w-7 h-7 text-xs rounded-lg', n === page ? 'bg-primary text-white' : 'text-muted hover:text-white hover:bg-white/5')}>
                  {n}
                </button>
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
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">{editing ? 'Edit Brand' : 'Add Brand'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Name</label>
                  <input value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value, slug: editing ? form.slug : generateSlug(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Slug</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Logo URL</label>
                  <input value={form.logoUrl} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={handleSave} disabled={saving || !form.name}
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
              <h3 className="text-lg font-semibold text-white mb-2">Delete Brand</h3>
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
