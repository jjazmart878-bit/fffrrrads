import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Star,
  StarOff,
  X,
  Eye,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface Product {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  discount: number;
  store: string;
  status: 'active' | 'inactive';
  featured: boolean;
}

const mockProducts: Product[] = Array.from({ length: 24 }, (_, i) => ({
  id: `prod-${i + 1}`,
  title: [
    'Wireless Bluetooth Headphones', 'Smart Watch Pro', 'Noise Cancelling Earbuds',
    '4K Action Camera', 'Portable Power Bank', 'Mechanical Keyboard',
    'Gaming Mouse', 'USB-C Hub', 'Laptop Stand', 'Webcam HD',
    'Smart Speaker', 'Fitness Tracker', 'Wireless Charger', 'Phone Case',
    'Screen Protector', 'Cable Organizer', 'Desk Lamp', 'Monitor Arm',
    'Ergonomic Chair', 'Standing Desk', 'Office Chair', 'Desk Mat',
    'Notebook Set', 'Pen Holder',
  ][i % 24],
  image: 'https://via.placeholder.com/48',
  category: ['Electronics', 'Fashion', 'Home', 'Sports', 'Books'][i % 5],
  price: Math.floor(Math.random() * 5000) + 499,
  discount: Math.floor(Math.random() * 60) + 5,
  store: ['Amazon', 'Flipkart', 'Myntra', 'Ajio', 'Nykaa'][i % 5],
  status: i % 5 === 0 ? 'inactive' : 'active',
  featured: i % 7 === 0,
}));

const categories = ['Electronics', 'Fashion', 'Home', 'Sports', 'Books'];
const stores = ['Amazon', 'Flipkart', 'Myntra', 'Ajio', 'Nykaa'];
const ITEMS_PER_PAGE = 8;

const emptyProduct: Product = {
  id: '', title: '', image: '', category: '', price: 0, discount: 0,
  store: '', status: 'active', featured: false,
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [storeFilter, setStoreFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const filtered = products.filter((p) => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter && p.category !== catFilter) return false;
    if (storeFilter && p.store !== storeFilter) return false;
    if (statusFilter && p.status !== statusFilter) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleBulkDelete = () => {
    if (selected.size === 0) return toast.error('No products selected');
    setProducts((prev) => prev.filter((p) => !selected.has(p.id)));
    toast.success(`${selected.size} product(s) deleted`);
    setSelected(new Set());
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const toggleSelectAll = () => {
    if (selected.size === paginated.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paginated.map((p) => p.id)));
    }
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleSave = (data: Product) => {
    setSaving(true);
    setTimeout(() => {
      if (editing) {
        setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...data, id: editing.id } : p)));
        toast.success('Product updated');
      } else {
        setProducts((prev) => [{ ...data, id: `prod-${Date.now()}` }, ...prev]);
        toast.success('Product created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 800);
  };

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Product deleted');
    setDeleteConfirm(null);
  };

  const toggleFeatured = (id: string) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)));
    const p = products.find((x) => x.id === id);
    toast.success(p?.featured ? 'Removed from featured' : 'Marked as featured');
  };

  function ProductModal({
    open,
    onClose,
    onSave,
    initial,
    saving,
  }: {
    open: boolean;
    onClose: () => void;
    onSave: (data: Product) => void;
    initial: Product | null;
    saving: boolean;
  }) {
    const [form, setForm] = useState<Product>(initial || emptyProduct);

    return (
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={onClose}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-10 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <h2 className="text-lg font-semibold text-white">{initial ? 'Edit Product' : 'Add Product'}</h2>
                <button onClick={onClose} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 overflow-y-auto max-h-[70vh] space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-muted mb-1.5">Title</label>
                    <input
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50"
                      placeholder="Product title"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Category</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                    >
                      <option value="">Select</option>
                      {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Store</label>
                    <select
                      value={form.store}
                      onChange={(e) => setForm({ ...form, store: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                    >
                      <option value="">Select</option>
                      {stores.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Price (₹)</label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Discount (%)</label>
                    <input
                      type="number"
                      value={form.discount}
                      onChange={(e) => setForm({ ...form, discount: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Image URL</label>
                    <input
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50"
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
              </div>
              <div className="flex items-center justify-end gap-3 p-5 border-t border-white/5">
                <button onClick={onClose} className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">
                  Cancel
                </button>
                <button
                  onClick={() => onSave(form)}
                  disabled={saving || !form.title}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? 'Saving...' : initial ? 'Update' : 'Create'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  function DeleteConfirm({ id, onConfirm, onCancel }: { id: string | null; onConfirm: (id: string) => void; onCancel: () => void }) {
    return (
      <AnimatePresence>
        {id && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={onCancel}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-lg font-semibold text-white mb-2">Delete Product</h3>
              <p className="text-sm text-muted mb-6">Are you sure? This action cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <button onClick={onCancel} className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all">Cancel</button>
                <button onClick={() => onConfirm(id)} className="px-4 py-2 text-sm font-medium text-white bg-error hover:bg-red-600 rounded-xl transition-all">Delete</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-sm text-muted mt-1">Manage your product catalog ({filtered.length} products)</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => { setCatFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
          >
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={storeFilter}
            onChange={(e) => { setStoreFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
          >
            <option value="">All Stores</option>
            {stores.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {selected.size > 0 && (
            <button onClick={handleBulkDelete} className="flex items-center gap-2 px-3 py-2 bg-error/20 text-error text-sm rounded-xl hover:bg-error/30 transition-all">
              <Trash2 className="w-4 h-4" />
              Delete ({selected.size})
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="pb-3 w-8">
                  <input
                    type="checkbox"
                    checked={paginated.length > 0 && selected.size === paginated.length}
                    onChange={toggleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="text-left pb-3 font-medium">Product</th>
                <th className="text-left pb-3 font-medium">Category</th>
                <th className="text-right pb-3 font-medium">Price</th>
                <th className="text-right pb-3 font-medium">Discount</th>
                <th className="text-left pb-3 font-medium">Store</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-center pb-3 font-medium">Featured</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((p) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(p.id)}
                      onChange={() => toggleSelect(p.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.title} className="w-9 h-9 rounded-lg object-cover bg-card-hover" />
                      <span className="text-white font-medium truncate max-w-[180px]">{p.title}</span>
                    </div>
                  </td>
                  <td className="py-3 text-muted">{p.category}</td>
                  <td className="py-3 text-right text-white">₹{p.price.toLocaleString()}</td>
                  <td className="py-3 text-right text-emerald-400">{p.discount}%</td>
                  <td className="py-3 text-muted">{p.store}</td>
                  <td className="py-3 text-center">
                    <span className={cn(
                      'inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full',
                      p.status === 'active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-muted bg-white/5',
                    )}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <button onClick={() => toggleFeatured(p.id)}>
                      {p.featured ? (
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ) : (
                        <StarOff className="w-4 h-4 text-muted" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => toggleFeatured(p)} className="p-1.5 text-muted hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition-all">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteConfirm(p.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-all">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted text-sm">No products found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-muted">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={cn(
                    'w-7 h-7 text-xs rounded-lg transition-all',
                    n === page ? 'bg-primary text-white' : 'text-muted hover:text-white hover:bg-white/5',
                  )}
                >
                  {n}
                </button>
              ))}
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ProductModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} initial={editing} saving={saving} />
      <DeleteConfirm id={deleteConfirm} onConfirm={handleDelete} onCancel={() => setDeleteConfirm(null)} />
    </motion.div>
  );
}
