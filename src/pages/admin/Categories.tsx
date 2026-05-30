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

interface Category {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  status: 'active' | 'inactive';
}

const mockData: Category[] = [
  { id: 'cat-1', name: 'Electronics', slug: 'electronics', productCount: 342, status: 'active' },
  { id: 'cat-2', name: 'Fashion', slug: 'fashion', productCount: 285, status: 'active' },
  { id: 'cat-3', name: 'Home & Kitchen', slug: 'home-kitchen', productCount: 198, status: 'active' },
  { id: 'cat-4', name: 'Sports', slug: 'sports', productCount: 156, status: 'inactive' },
  { id: 'cat-5', name: 'Books', slug: 'books', productCount: 89, status: 'active' },
  { id: 'cat-6', name: 'Beauty', slug: 'beauty', productCount: 67, status: 'active' },
  { id: 'cat-7', name: 'Automotive', slug: 'automotive', productCount: 45, status: 'inactive' },
  { id: 'cat-8', name: 'Toys', slug: 'toys', productCount: 78, status: 'active' },
];

const ITEMS_PER_PAGE = 6;

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(mockData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', status: 'active' as const });

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', slug: '', status: 'active' });
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setForm({ name: cat.name, slug: cat.slug, status: cat.status });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name) return toast.error('Name is required');
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        setCategories((prev) =>
          prev.map((c) => (c.id === editing.id ? { ...c, name: form.name, slug: form.slug, status: form.status } : c)),
        );
        toast.success('Category updated');
      } else {
        setCategories((prev) => [
          { id: `cat-${Date.now()}`, name: form.name, slug: form.slug, productCount: 0, status: form.status },
          ...prev,
        ]);
        toast.success('Category created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 600);
  };

  const handleDelete = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success('Category deleted');
    setDeleteId(null);
  };

  const toggleStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' } : c)),
    );
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-sm text-muted mt-1">{filtered.length} categories</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search categories..."
            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">Name</th>
                <th className="text-left pb-3 font-medium">Slug</th>
                <th className="text-right pb-3 font-medium">Products</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((cat) => (
                <motion.tr
                  key={cat.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="py-3 text-white font-medium">{cat.name}</td>
                  <td className="py-3 text-muted font-mono text-xs">{cat.slug}</td>
                  <td className="py-3 text-right text-white">{cat.productCount}</td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => toggleStatus(cat.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full transition-all',
                        cat.status === 'active'
                          ? 'text-emerald-400 bg-emerald-500/10'
                          : 'text-muted bg-white/5',
                      )}
                    >
                      {cat.status === 'active' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {cat.status}
                    </button>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(cat)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteId(cat.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-all">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-muted text-sm">No categories found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-muted">Page {page} of {totalPages}</span>
            <div className="flex items-center gap-1">
              <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)}
                  className={cn('w-7 h-7 text-xs rounded-lg transition-all', n === page ? 'bg-primary text-white' : 'text-muted hover:text-white hover:bg-white/5')}>
                  {n}
                </button>
              ))}
              <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all disabled:opacity-30">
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
                <h2 className="text-lg font-semibold text-white">{editing ? 'Edit Category' : 'Add Category'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value, slug: editing ? form.slug : generateSlug(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Slug</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">Cancel</button>
                <button onClick={handleSave} disabled={saving || !form.name}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50">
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
              <h3 className="text-lg font-semibold text-white mb-2">Delete Category</h3>
              <p className="text-sm text-muted mb-6">Products in this category will be uncategorized.</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">Cancel</button>
                <button onClick={() => handleDelete(deleteId)}
                  className="px-4 py-2 text-sm font-medium text-white bg-error hover:bg-red-600 rounded-xl transition-all">Delete</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
