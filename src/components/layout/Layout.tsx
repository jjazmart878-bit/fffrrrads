import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from '@/components/common/ScrollToTop';
import PawCursorTrail from '@/components/common/PawCursorTrail';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const hideFooter = location.pathname.startsWith('/products') || location.pathname.startsWith('/categories');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PawCursorTrail />
      <Header />
      <main className="flex-1 pt-20">
        {children}
      </main>
      {!hideFooter && <Footer />}
      <ScrollToTop />
    </div>
  );
}
