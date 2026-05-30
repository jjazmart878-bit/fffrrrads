import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store';
import Layout from '@/components/layout/Layout';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AdminLayout from '@/components/admin/AdminLayout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import AdminRoute from '@/components/common/AdminRoute';
import ScrollToTop from '@/components/common/ScrollToTop';
import PawLoader from '@/components/common/PawLoader';

const Home = lazy(() => import('@/pages/Home'));
const ProductListing = lazy(() => import('@/pages/ProductListing'));
const ProductDetails = lazy(() => import('@/pages/ProductDetails'));
const CategoryListing = lazy(() => import('@/pages/CategoryListing'));
const CouponsPage = lazy(() => import('@/pages/CouponsPage'));
const StoresPage = lazy(() => import('@/pages/StoresPage'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const Contact = lazy(() => import('@/pages/Contact'));
const About = lazy(() => import('@/pages/About'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const WishlistPage = lazy(() => import('@/pages/WishlistPage'));
const ClickHistory = lazy(() => import('@/pages/ClickHistory'));
const SavedProducts = lazy(() => import('@/pages/SavedProducts'));
const NotificationsPage = lazy(() => import('@/pages/NotificationsPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));

const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('@/pages/admin/Products'));
const AdminCategories = lazy(() => import('@/pages/admin/Categories'));
const AdminBrands = lazy(() => import('@/pages/admin/Brands'));
const AdminCoupons = lazy(() => import('@/pages/admin/Coupons'));
const AdminBanners = lazy(() => import('@/pages/admin/Banners'));
const AdminBlog = lazy(() => import('@/pages/admin/Blog'));
const AdminUsers = lazy(() => import('@/pages/admin/Users'));
const AdminNetworks = lazy(() => import('@/pages/admin/Networks'));
const AdminSync = lazy(() => import('@/pages/admin/SyncLogs'));
const AdminAnalytics = lazy(() => import('@/pages/admin/Analytics'));
const AdminReports = lazy(() => import('@/pages/admin/Reports'));
const AdminSettings = lazy(() => import('@/pages/admin/Settings'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <PawLoader size="lg" text="Loading..." />
    </div>
  );
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  return <Layout>{children}</Layout>;
}

function DashboardRoute({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <ProtectedRoute>
      <DashboardLayout title={title}>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ScrollToTop />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#111118',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: {
                iconTheme: { primary: '#10B981', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#EF4444', secondary: '#fff' },
              },
            }}
          />
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
                <Route path="/products" element={<PublicRoute><ProductListing /></PublicRoute>} />
                <Route path="/products/:id" element={<PublicRoute><ProductDetails /></PublicRoute>} />
                <Route path="/categories/:slug" element={<PublicRoute><CategoryListing /></PublicRoute>} />
                <Route path="/coupons" element={<PublicRoute><CouponsPage /></PublicRoute>} />
                <Route path="/stores" element={<PublicRoute><StoresPage /></PublicRoute>} />
                <Route path="/blog" element={<PublicRoute><Blog /></PublicRoute>} />
                <Route path="/blog/:slug" element={<PublicRoute><BlogPost /></PublicRoute>} />
                <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
                <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
                <Route path="/reset-password/:token" element={<PublicRoute><ResetPassword /></PublicRoute>} />
                <Route path="/contact" element={<PublicRoute><Contact /></PublicRoute>} />
                <Route path="/about" element={<PublicRoute><About /></PublicRoute>} />

                <Route path="/dashboard" element={<DashboardRoute title="Dashboard"><Dashboard /></DashboardRoute>} />
                <Route path="/wishlist" element={<DashboardRoute title="Wishlist"><WishlistPage /></DashboardRoute>} />
                <Route path="/clicks" element={<DashboardRoute title="Click History"><ClickHistory /></DashboardRoute>} />
                <Route path="/saved" element={<DashboardRoute title="Saved Products"><SavedProducts /></DashboardRoute>} />
                <Route path="/notifications" element={<DashboardRoute title="Notifications"><NotificationsPage /></DashboardRoute>} />
                <Route path="/profile" element={<DashboardRoute title="Profile"><ProfilePage /></DashboardRoute>} />
                <Route path="/settings" element={<DashboardRoute title="Settings"><SettingsPage /></DashboardRoute>} />

                <Route path="/admin" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/products" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminProducts /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/categories" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminCategories /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/brands" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminBrands /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/coupons" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminCoupons /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/banners" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminBanners /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/blog" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminBlog /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminUsers /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/networks" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminNetworks /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/sync" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminSync /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/analytics" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminAnalytics /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/reports" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminReports /></AdminLayout></AdminRoute></ProtectedRoute>} />
                <Route path="/admin/settings" element={<ProtectedRoute><AdminRoute><AdminLayout><AdminSettings /></AdminLayout></AdminRoute></ProtectedRoute>} />

                <Route path="*" element={<PublicRoute><NotFound /></PublicRoute>} />
              </Routes>
            </Suspense>
          </AnimatePresence>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}
