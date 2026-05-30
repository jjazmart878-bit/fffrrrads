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
  Calendar,
  User,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatDate, generateSlug } from '@/lib/utils';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  published: boolean;
  createdAt: string;
}

const mockData: BlogPost[] = Array.from({ length: 14 }, (_, i) => ({
  id: `blog-${i + 1}`,
  title: [
    'Top 10 Affiliate Marketing Tips', 'How to Maximize Your Commissions',
    'Best Products to Promote in 2026', 'Understanding Affiliate Networks',
    'Content Marketing Strategies', 'SEO for Affiliate Websites',
    'Social Media Affiliate Marketing', 'Email Marketing for Affiliates',
    'Niche Selection Guide', 'Building Trust with Your Audience',
    'Mobile Marketing Trends', 'Conversion Rate Optimization',
    'Analytics for Affiliates', 'Scaling Your Affiliate Business',
  ][i],
  slug: '',
  excerpt: 'Lorem ipsum dolor sit amet consectetur adipiscing elit...',
  content: 'Full content here...',
  image: 'https://via.placeholder.com/80x80/7C3AED/FFFFFF?text=Blog',
  author: ['Admin', 'John Doe', 'Sarah Smith', 'Mike Johnson', 'Emma Wilson'][i % 5],
  category: ['Marketing', 'Tips', 'Strategy', 'News', 'Tutorials'][i % 5],
  tags: ['affiliate', 'marketing'],
  published: i % 3 !== 0,
  createdAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
}));

const ITEMS_PER_PAGE = 8;

export default function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>(mockData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '', image: '',
    author: '', category: '', tags: '', published: false,
  });

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: '', slug: '', excerpt: '', content: '', image: '', author: '', category: '', tags: '', published: false });
    setModalOpen(true);
  };

  const openEdit = (p: BlogPost) => {
    setEditing(p);
    setForm({ title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content, image: p.image, author: p.author, category: p.category, tags: p.tags.join(', '), published: p.published });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title) return toast.error('Title is required');
    setSaving(true);
    setTimeout(() => {
      const slug = form.slug || generateSlug(form.title);
      const tags = form.tags.split(',').map((t) => t.trim()).filter(Boolean);
      if (editing) {
        setPosts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form, slug, tags } : p)));
        toast.success('Post updated');
      } else {
        setPosts((prev) => [{ id: `blog-${Date.now()}`, ...form, slug, tags, createdAt: new Date().toISOString() }, ...prev]);
        toast.success('Post created');
      }
      setSaving(false);
      setModalOpen(false);
    }, 600);
  };

  const handleDelete = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Post deleted');
    setDeleteId(null);
  };

  const togglePublished = (id: string) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p)));
    const p = posts.find((x) => x.id === id);
    toast.success(p?.published ? 'Unpublished' : 'Published');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
          <p className="text-sm text-muted mt-1">{filtered.length} posts</p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-xl transition-all">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search posts..."
            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">Post</th>
                <th className="text-left pb-3 font-medium">Author</th>
                <th className="text-left pb-3 font-medium">Category</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-left pb-3 font-medium">Date</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((post) => (
                <motion.tr key={post.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={post.image} alt={post.title} className="w-10 h-10 rounded-lg object-cover bg-card-hover" />
                      <span className="text-white font-medium truncate max-w-[200px]">{post.title}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5 text-muted">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5 text-muted">
                      <FolderOpen className="w-3 h-3" />
                      {post.category}
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <button onClick={() => togglePublished(post.id)}
                      className={cn('inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full',
                        post.published ? 'text-emerald-400 bg-emerald-500/10' : 'text-muted bg-white/5')}>
                      {post.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {post.published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="py-3 text-muted text-xs">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {formatDate(post.createdAt)}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(post)} className="p-1.5 text-muted hover:text-primary hover:bg-primary/10 rounded-lg">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setDeleteId(post.id)} className="p-1.5 text-muted hover:text-error hover:bg-error/10 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={6} className="py-12 text-center text-muted text-sm">No posts found</td></tr>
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
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">{editing ? 'Edit Post' : 'New Post'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Title</label>
                  <input value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value, slug: editing ? form.slug : generateSlug(e.target.value) })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Slug</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 font-mono" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Excerpt</label>
                  <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={2}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 resize-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Content</label>
                  <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50 resize-none font-mono" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Cover Image URL</label>
                  <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Author</label>
                  <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Category</label>
                  <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">Tags (comma separated)</label>
                  <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={form.published}
                      onChange={(e) => setForm({ ...form, published: e.target.checked })}
                      className="sr-only peer" />
                    <div className="w-10 h-5 bg-white/10 rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                  </label>
                  <span className="text-sm text-muted">{form.published ? 'Published' : 'Draft'}</span>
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
              <h3 className="text-lg font-semibold text-white mb-2">Delete Post</h3>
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
