import { motion } from 'framer-motion';
import {
  MousePointerClick,
  Bookmark,
  Ticket,
  Heart,
  ArrowRight,
  ShoppingBag,
  Store,
  Tag,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import { useAuth } from '@/hooks/useAuth';

const stats = [
  { icon: MousePointerClick, label: 'Total Clicks', value: 1247, color: 'from-blue-500 to-cyan-500', href: '/clicks' },
  { icon: Bookmark, label: 'Products Saved', value: 89, color: 'from-emerald-500 to-teal-500', href: '/saved' },
  { icon: Ticket, label: 'Coupons Used', value: 34, color: 'from-orange-500 to-rose-500', href: '/coupons' },
  { icon: Heart, label: 'Wishlist Items', value: 56, color: 'from-pink-500 to-purple-500', href: '/wishlist' },
];

const recentClicks = [
  { product: 'Sony WH-1000XM5', store: 'Amazon', date: '2026-05-28', status: 'Converted' },
  { product: 'iPhone 16 Pro Max', store: 'Flipkart', date: '2026-05-27', status: 'Pending' },
  { product: 'MacBook Air M4', store: 'Amazon', date: '2026-05-26', status: 'Converted' },
  { product: 'Samsung Galaxy S25', store: 'Amazon', date: '2026-05-25', status: 'Expired' },
  { product: 'Nike Air Max', store: 'Myntra', date: '2026-05-24', status: 'Converted' },
  { product: 'Dyson V15 Detect', store: 'Flipkart', date: '2026-05-23', status: 'Pending' },
  { product: 'LG OLED C4 65"', store: 'Amazon', date: '2026-05-22', status: 'Converted' },
  { product: 'OnePlus 13', store: 'Amazon', date: '2026-05-21', status: 'Pending' },
  { product: 'Sony A7 IV', store: 'Flipkart', date: '2026-05-20', status: 'Converted' },
  { product: 'Bose QC Ultra', store: 'Amazon', date: '2026-05-19', status: 'Expired' },
];

const statusColors: Record<string, string> = {
  Converted: 'bg-success/10 text-success border-success/20',
  Pending: 'bg-warning/10 text-warning border-warning/20',
  Expired: 'bg-error/10 text-error border-error/20',
};

const quickLinks = [
  { icon: ShoppingBag, label: 'Browse Products', href: '/products', desc: 'Find your next deal' },
  { icon: Tag, label: 'Coupons', href: '/coupons', desc: 'Save with coupon codes' },
  { icon: Store, label: 'Stores', href: '/stores', desc: 'Explore partner stores' },
  { icon: Bookmark, label: 'Saved', href: '/saved', desc: 'View saved products' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Welcome back, {user?.name?.split(' ')[0] || 'User'}
        </h1>
        <p className="text-muted mt-1">Here's your affiliate performance overview.</p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.href}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl p-5 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity" />
            <div className="relative z-10">
              <div className={cn(
                'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3',
                stat.color,
              )}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-white mb-1">
                <AnimatedCounter to={stat.value} duration={2} />
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          </Link>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <h2 className="text-lg font-semibold text-white">Recent Clicks</h2>
            <Link
              to="/clicks"
              className="text-sm text-primary-light hover:text-white transition-colors flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3 text-muted font-medium">Product</th>
                  <th className="text-left px-5 py-3 text-muted font-medium">Store</th>
                  <th className="text-left px-5 py-3 text-muted font-medium">Date</th>
                  <th className="text-left px-5 py-3 text-muted font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentClicks.map((click, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-5 py-3 text-white">{click.product}</td>
                    <td className="px-5 py-3 text-muted">{click.store}</td>
                    <td className="px-5 py-3 text-muted">{click.date}</td>
                    <td className="px-5 py-3">
                      <span
                        className={cn(
                          'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border',
                          statusColors[click.status],
                        )}
                      >
                        {click.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Quick Links</h2>
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-card/80 backdrop-blur-xl hover:border-primary/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                <link.icon className="w-5 h-5 text-primary-light" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white group-hover:text-primary-light transition-colors">
                  {link.label}
                </p>
                <p className="text-xs text-muted">{link.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary-light transition-colors shrink-0" />
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
