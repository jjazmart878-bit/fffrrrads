import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import DashboardSidebar from './DashboardSidebar';
import { useAuth } from '@/hooks/useAuth';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

const breadcrumbMap: Record<string, string> = {
  dashboard: 'Dashboard',
  wishlist: 'My Wishlist',
  clicks: 'Click History',
  saved: 'Saved Products',
  coupons: 'Coupons',
  notifications: 'Notifications',
  profile: 'Profile',
  settings: 'Settings',
};

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const pathname = location.pathname;

  if (!isAuthenticated) return <>{children}</>;

  const segments = pathname.split('/').filter(Boolean);
  const pageTitle = title || breadcrumbMap[segments[segments.length - 1]] || 'Dashboard';

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center gap-4 px-6 py-4 border-b border-white/5 bg-card/50 backdrop-blur-xl shrink-0">
          <label
            htmlFor="mobile-menu-toggle"
            className="lg:hidden p-2 text-muted hover:text-white hover:bg-white/5 rounded-xl transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </label>

          <nav className="flex items-center gap-1.5 text-sm">
            <a href="/" className="text-muted hover:text-white transition-colors">
              <Home className="w-4 h-4" />
            </a>
            {segments.map((segment, index) => {
              const isLast = index === segments.length - 1;
              const label = breadcrumbMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
              return (
                <div key={segment} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  <span
                    className={cn(
                      isLast ? 'text-white font-medium' : 'text-muted hover:text-white transition-colors',
                    )}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </nav>

          <div className="flex-1" />

          {pageTitle && (
            <h1 className="text-lg font-semibold text-white lg:hidden">{pageTitle}</h1>
          )}
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
