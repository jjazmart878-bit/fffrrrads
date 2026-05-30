import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Shield,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

interface AdminHeaderProps {
  onMenuToggle: () => void;
}

const breadcrumbMap: Record<string, string> = {
  '': 'Dashboard',
  products: 'Products',
  categories: 'Categories',
  brands: 'Brands',
  coupons: 'Coupons',
  banners: 'Banners',
  blog: 'Blog Posts',
  users: 'Users',
  networks: 'Networks',
  sync: 'Sync Logs',
  analytics: 'Analytics',
  reports: 'Reports',
  settings: 'Settings',
};

export default function AdminHeader({ onMenuToggle }: AdminHeaderProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const segments = location.pathname.split('/').filter(Boolean);
  const pageTitle = breadcrumbMap[segments[segments.length - 1]] || 'Dashboard';

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const notifications = [
    { id: 1, text: 'New user registered', time: '2m ago', unread: true },
    { id: 2, text: 'Product sync completed', time: '15m ago', unread: true },
    { id: 3, text: 'New affiliate click record', time: '1h ago', unread: false },
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 px-4 md:px-6 py-3 border-b border-white/5 bg-card/70 backdrop-blur-xl shrink-0">
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="hidden md:flex items-center gap-2 text-sm">
        <span className="text-muted">Admin</span>
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1;
          const label = breadcrumbMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
          return (
            <div key={segment} className="flex items-center gap-2">
              <span className="text-muted">/</span>
              <span className={isLast ? 'text-white font-medium' : 'text-muted'}>{label}</span>
            </div>
          );
        })}
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <div className="relative hidden sm:block">
          <AnimatePresence mode="wait">
            {searchOpen ? (
              <motion.div
                key="search-bar"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search admin..."
                  className="w-full pl-9 pr-8 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                />
                <button
                  onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="search-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSearchOpen(true)}
                className="p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                <Search className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-card" />
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 top-full mt-2 w-80 bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 border-b border-white/5">
                  <p className="text-sm font-semibold text-white">Notifications</p>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        'flex items-start gap-3 p-3 hover:bg-white/5 transition-colors cursor-pointer',
                        n.unread && 'bg-primary/5',
                      )}
                    >
                      <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', n.unread ? 'bg-primary' : 'bg-transparent')} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{n.text}</p>
                        <p className="text-xs text-muted">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-white/5 text-center">
                  <button className="text-xs text-primary hover:text-primary-light transition-colors">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <ChevronDown className="w-4 h-4 text-muted hidden sm:block" />
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 top-full mt-2 w-56 bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 border-b border-white/5">
                  <p className="text-sm font-semibold text-white">{user?.name || 'Admin'}</p>
                  <p className="text-xs text-muted">{user?.email || 'admin@example.com'}</p>
                </div>
                <div className="p-2">
                  <button className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all">
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                  <button className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all">
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all">
                    <Shield className="w-4 h-4" />
                    Admin Panel
                  </button>
                </div>
                <div className="p-2 border-t border-white/5">
                  <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <h1 className="text-lg font-semibold text-white md:hidden">{pageTitle}</h1>
    </header>
  );
}
