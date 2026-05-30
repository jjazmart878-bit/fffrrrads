import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Copyright,
  TicketPercent,
  Image,
  FileText,
  Users,
  Globe,
  RefreshCw,
  BarChart3,
  FileSpreadsheet,
  Settings,
  ChevronLeft,
  LogOut,
  X,
  Menu,
  Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

interface NavItem {
  icon: typeof LayoutDashboard;
  label: string;
  path: string;
}

const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: 'Main',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
      { icon: Package, label: 'Products', path: '/admin/products' },
      { icon: FolderTree, label: 'Categories', path: '/admin/categories' },
      { icon: Copyright, label: 'Brands', path: '/admin/brands' },
      { icon: TicketPercent, label: 'Coupons', path: '/admin/coupons' },
      { icon: Image, label: 'Banners', path: '/admin/banners' },
    ],
  },
  {
    title: 'Content',
    items: [
      { icon: FileText, label: 'Blog Posts', path: '/admin/blog' },
      { icon: Users, label: 'Users', path: '/admin/users' },
    ],
  },
  {
    title: 'System',
    items: [
      { icon: Globe, label: 'Networks', path: '/admin/networks' },
      { icon: RefreshCw, label: 'Sync Logs', path: '/admin/sync' },
      { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
      { icon: FileSpreadsheet, label: 'Reports', path: '/admin/reports' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ],
  },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="relative overflow-hidden p-5 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 border-b border-white/5">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-accent/20 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center ring-2 ring-white/10 shrink-0 overflow-hidden">
            <img src="/brandlogo.png" alt="CouponKitty" className="w-7 h-7 object-contain" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <p className="text-sm font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CouponKitty Admin
              </p>
              <p className="text-[10px] text-muted">Control Panel</p>
            </motion.div>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        {navSections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="text-[10px] uppercase tracking-widest text-muted/60 font-semibold px-3 mb-1">
                {section.title}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group',
                      isActive
                        ? 'text-white bg-gradient-to-r from-primary/20 to-accent/10 border border-primary/20'
                        : 'text-muted hover:text-white hover:bg-white/5',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div
                          layoutId="admin-nav-active"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-gradient-to-b from-primary to-accent rounded-full"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      <item.icon className="w-4.5 h-4.5 shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {isActive && !collapsed && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/5 space-y-2">
        <div className={cn('flex items-center gap-3 px-3 py-2', collapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white shrink-0 ring-2 ring-white/10">
            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{user?.name || 'Admin'}</p>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-primary-light" />
                <span className="text-[10px] text-primary-light font-medium">{user?.role || 'admin'}</span>
              </div>
            </div>
          )}
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all w-full"
        >
          <LogOut className="w-4.5 h-4.5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-card border border-white/10 rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all"
        aria-label="Open admin sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-card border-r border-white/10 z-50 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
                    <img src="/brandlogo.png" alt="CouponKitty" className="w-5 h-5 object-contain" />
                  </div>
                  <span className="text-sm font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    CouponKitty Admin
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {sidebar}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ width: collapsed ? 72 : 260 }}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col bg-card/80 backdrop-blur-xl border-r border-white/5 overflow-hidden relative z-40 fixed left-0 top-0 bottom-0"
      >
        <div className="flex items-center justify-end p-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-all"
          >
            <ChevronLeft
              className={cn('w-4 h-4 transition-transform duration-300', collapsed && 'rotate-180')}
            />
          </button>
        </div>
        {sidebar}
      </motion.aside>
    </>
  );
}
