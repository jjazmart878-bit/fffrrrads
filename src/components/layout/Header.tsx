import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { Search, Heart, Menu, X, ChevronDown, LogOut, Settings, LayoutDashboard, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from '@/components/common/Logo';
import { useAuth } from '@/hooks/useAuth';
import { toggleSearch } from '@/store/slices/uiSlice';
import SearchModal from '@/components/common/SearchModal';

const navLinks = [
  { label: 'Products', path: '/products' },
  { label: 'Deals', path: '/products?deals=true' },
  { label: 'Coupons', path: '/coupons' },
  { label: 'Stores', path: '/stores' },
  { label: 'Blog', path: '/blog' },
];

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'navbar-glow bg-gradient-to-b from-background/95 via-background/90 to-background/85 backdrop-blur-xl shadow-lg shadow-black/10'
            : 'bg-gradient-to-b from-background/90 via-background/85 to-background/80 backdrop-blur-sm'
        )}
      >
        <div className="relative max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          {isScrolled && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <svg className="absolute -top-4 right-[15%] w-5 h-5 text-primary/[0.04] animate-paw-float" viewBox="0 0 24 24" fill="currentColor" style={{ animationDelay: '0s' }}>
                <circle cx="12" cy="16" r="4.5" /><circle cx="3" cy="7" r="2.2" /><circle cx="7.5" cy="3" r="2.2" /><circle cx="16.5" cy="3" r="2.2" /><circle cx="21" cy="7" r="2.2" />
              </svg>
              <svg className="absolute -top-2 right-[45%] w-3 h-3 text-primary/[0.03] animate-paw-float" viewBox="0 0 24 24" fill="currentColor" style={{ animationDelay: '1.5s' }}>
                <circle cx="12" cy="16" r="4.5" /><circle cx="3" cy="7" r="2.2" /><circle cx="7.5" cy="3" r="2.2" /><circle cx="16.5" cy="3" r="2.2" /><circle cx="21" cy="7" r="2.2" />
              </svg>
              <svg className="absolute -top-1 right-[70%] w-4 h-4 text-primary/[0.03] animate-paw-float" viewBox="0 0 24 24" fill="currentColor" style={{ animationDelay: '0.8s' }}>
                <circle cx="12" cy="16" r="4.5" /><circle cx="3" cy="7" r="2.2" /><circle cx="7.5" cy="3" r="2.2" /><circle cx="16.5" cy="3" r="2.2" /><circle cx="21" cy="7" r="2.2" />
              </svg>
            </div>
          )}
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-6 sm:gap-10">
              <Link to="/" className="group">
                <Logo />
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="px-3 py-1.5 text-sm text-neutral-400 hover:text-white rounded-md hover:bg-white/[0.04] transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => dispatch(toggleSearch())}
                className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                to="/wishlist"
                className="relative p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
              >
                <Heart className="w-4 h-4" />
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-primary rounded-full text-[8px] font-bold text-white flex items-center justify-center shadow-lg">
                  3
                </span>
              </Link>

              {isAuthenticated && user ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/[0.04] transition-all"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[11px] font-medium text-primary">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <ChevronDown className="w-3 h-3 text-neutral-500" />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-neutral-900 border border-white/[0.06] shadow-xl shadow-black/30 z-50 overflow-hidden"
                        >
                          <div className="p-2.5 border-b border-white/[0.04]">
                            <p className="text-sm font-medium text-white">{user.name}</p>
                            <p className="text-xs text-neutral-500 truncate">{user.email}</p>
                          </div>
                          <div className="p-1">
                            {[
                              { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
                              { label: 'Wishlist', icon: Heart, path: '/wishlist' },
                              { label: 'Settings', icon: Settings, path: '/settings' },
                            ].map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsUserMenuOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                              >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                              </Link>
                            ))}
                            {user.role === 'ADMIN' && (
                              <Link
                                to="/admin"
                                onClick={() => setIsUserMenuOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                              >
                                <LayoutDashboard className="w-4 h-4" />
                                Admin Panel
                              </Link>
                            )}
                          </div>
                          <div className="p-1 border-t border-white/[0.04]">
                            <button
                              onClick={() => { logout(); setIsUserMenuOpen(false); }}
                              className="flex items-center gap-2.5 px-3 py-2 text-sm text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg w-full transition-all"
                            >
                              <LogOut className="w-4 h-4" />
                              Sign out
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-3 py-1.5 text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    className="btn-shimmer btn-paw px-3.5 py-1.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-all"
                  >
                    Sign up
                  </Link>
                </div>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-neutral-950 border-l border-white/[0.06] z-50 overflow-y-auto"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-8">
                  <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                    <Logo />
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-1 mb-8">
                  {[{ label: 'Home', path: '/' }, ...navLinks].map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center px-3 py-2.5 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {isAuthenticated && user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-sm font-medium text-primary">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{user.name}</p>
                        <p className="text-xs text-neutral-500">{user.email}</p>
                      </div>
                    </div>
                    <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all">
                      <Heart className="w-4 h-4" /> Wishlist
                    </Link>
                    <Link to="/settings" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all">
                      <Settings className="w-4 h-4" /> Settings
                    </Link>
                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg w-full transition-all">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block w-full px-4 py-2.5 text-center text-sm font-medium text-white bg-white/[0.06] rounded-lg hover:bg-white/[0.1] transition-all">
                      Log in
                    </Link>
                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="btn-shimmer btn-paw block w-full px-4 py-2.5 text-center text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-all">
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SearchModal />
    </>
  );
}
