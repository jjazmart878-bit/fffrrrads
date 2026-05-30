import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  Shield,
  ShieldCheck,
  ShieldX,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Mail,
  User as UserIcon,
  AlertTriangle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { cn, formatDate, formatRelativeTime } from '@/lib/utils';

interface AppUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'user' | 'editor' | 'moderator';
  status: 'active' | 'suspended' | 'banned';
  lastLogin: string;
  createdAt: string;
}

const mockData: AppUser[] = Array.from({ length: 24 }, (_, i) => ({
  id: `usr-${i + 1}`,
  name: ['John Doe', 'Sarah Smith', 'Mike Johnson', 'Emma Wilson', 'Alex Brown',
    'Lisa Davis', 'Robert Taylor', 'Emily Clark', 'David Lee', 'Anna White',
    'James Wilson', 'Sophie Martin', 'Daniel Kim', 'Olivia Chen', 'Chris Lee',
    'Mia Johnson', 'Ryan Park', 'Zoe Wright', 'Ethan Adams', 'Lily Scott',
    'Noah Hill', 'Ava Green', 'Liam Baker', 'Isabella Torres'][i],
  email: `user${i + 1}@example.com`,
  avatar: '',
  role: i === 0 ? 'admin' : i % 5 === 0 ? 'editor' : i % 7 === 0 ? 'moderator' : 'user',
  status: i % 8 === 0 ? 'suspended' : i % 11 === 0 ? 'banned' : 'active',
  lastLogin: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
  createdAt: new Date(Date.now() - Math.random() * 86400000 * 365).toISOString(),
}));

const roleColors: Record<string, string> = {
  admin: 'text-rose-400 bg-rose-500/10',
  editor: 'text-primary-light bg-primary/10',
  moderator: 'text-amber-400 bg-amber-500/10',
  user: 'text-muted bg-white/5',
};

const statusColors: Record<string, string> = {
  active: 'text-emerald-400 bg-emerald-500/10',
  suspended: 'text-amber-400 bg-amber-500/10',
  banned: 'text-rose-400 bg-rose-500/10',
};

const ITEMS_PER_PAGE = 8;

export default function AdminUsers() {
  const [users, setUsers] = useState<AppUser[]>(mockData);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const [confirmAction, setConfirmAction] = useState<{ user: AppUser; action: 'suspend' | 'ban' | 'activate' } | null>(null);

  const filtered = users.filter((u) => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (roleFilter && u.role !== roleFilter) return false;
    if (statusFilter && u.status !== statusFilter) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleAction = (user: AppUser, action: 'suspend' | 'ban' | 'activate') => {
    setConfirmAction({ user, action });
  };

  const confirmActionFn = () => {
    if (!confirmAction) return;
    const { user, action } = confirmAction;
    const newStatus = action === 'activate' ? 'active' : action;
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)));
    toast.success(`User ${action === 'activate' ? 'activated' : action === 'suspend' ? 'suspended' : 'banned'}`);
    setConfirmAction(null);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <p className="text-sm text-muted mt-1">{filtered.length} users</p>
      </div>

      <div className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search users..."
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50" />
          </div>
          <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="moderator">Moderator</option>
            <option value="user">User</option>
          </select>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-primary/50">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="banned">Banned</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted text-xs uppercase tracking-wider border-b border-white/5">
                <th className="text-left pb-3 font-medium">User</th>
                <th className="text-left pb-3 font-medium">Role</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-left pb-3 font-medium">Last Login</th>
                <th className="text-left pb-3 font-medium">Joined</th>
                <th className="text-right pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((u) => (
                <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors cursor-pointer"
                  onClick={() => setSelectedUser(u)}>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white shrink-0">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">{u.name}</p>
                        <p className="text-xs text-muted flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {u.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', roleColors[u.role])}>
                      <Shield className="w-3 h-3" />
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={cn('inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', statusColors[u.status])}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 text-muted text-xs">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(u.lastLogin)}
                    </span>
                  </td>
                  <td className="py-3 text-muted text-xs">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {formatDate(u.createdAt)}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {u.status === 'active' ? (
                        <>
                          <button onClick={(e) => { e.stopPropagation(); handleAction(u, 'suspend'); }}
                            className="px-2 py-1 text-[10px] font-medium text-amber-400 hover:bg-amber-500/10 rounded-lg transition-all">
                            Suspend
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); handleAction(u, 'ban'); }}
                            className="px-2 py-1 text-[10px] font-medium text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all">
                            Ban
                          </button>
                        </>
                      ) : (
                        <button onClick={(e) => { e.stopPropagation(); handleAction(u, 'activate'); }}
                          className="px-2 py-1 text-[10px] font-medium text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all">
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={6} className="py-12 text-center text-muted text-sm">No users found</td></tr>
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
        {selectedUser && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setSelectedUser(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">User Details</h2>
                <button onClick={() => setSelectedUser(null)} className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-white mb-3">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-lg font-semibold text-white">{selectedUser.name}</h3>
                <p className="text-sm text-muted">{selectedUser.email}</p>
                <div className="flex gap-2 mt-3">
                  <span className={cn('text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize', roleColors[selectedUser.role])}>
                    {selectedUser.role}
                  </span>
                  <span className={cn('text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize', statusColors[selectedUser.status])}>
                    {selectedUser.status}
                  </span>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-muted">Last Login</span>
                  <span className="text-white">{formatRelativeTime(selectedUser.lastLogin)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-muted">Joined</span>
                  <span className="text-white">{formatDate(selectedUser.createdAt)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted">User ID</span>
                  <span className="text-white font-mono text-xs">{selectedUser.id}</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmAction && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setConfirmAction(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm z-50 bg-card border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white capitalize">{confirmAction.action} User</h3>
                  <p className="text-sm text-muted">{confirmAction.user.name}</p>
                </div>
              </div>
              <p className="text-sm text-muted mb-6">
                Are you sure you want to {confirmAction.action} this user?
              </p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setConfirmAction(null)}
                  className="px-4 py-2 text-sm text-muted hover:text-white hover:bg-white/5 rounded-xl">Cancel</button>
                <button onClick={confirmActionFn}
                  className={cn('px-4 py-2 text-sm font-medium text-white rounded-xl',
                    confirmAction.action === 'activate' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-error hover:bg-red-600')}>
                  {confirmAction.action === 'activate' ? 'Activate' : confirmAction.action === 'suspend' ? 'Suspend' : 'Ban'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
