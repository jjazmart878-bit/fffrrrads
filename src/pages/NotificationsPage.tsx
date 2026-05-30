import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  CheckCheck,
  Trash2,
  Filter,
} from 'lucide-react';
import { cn, formatRelativeTime } from '@/lib/utils';
import toast from 'react-hot-toast';

type NotificationType = 'info' | 'success' | 'warning' | 'error';
type FilterTab = 'all' | 'info' | 'success' | 'warning' | 'error';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1', type: 'success', title: 'Click Converted!',
    message: 'Your click on Sony WH-1000XM5 from Amazon has been converted. Commission credited!',
    time: new Date(Date.now() - 1000 * 60 * 5).toISOString(), read: false,
  },
  {
    id: '2', type: 'info', title: 'New Coupon Available',
    message: 'Extra 10% off on electronics at Flipkart. Use code FLIP10.',
    time: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: false,
  },
  {
    id: '3', type: 'warning', title: 'Price Drop Alert',
    message: 'MacBook Air M4 dropped by ₹5,000 on Amazon. Check it out now!',
    time: new Date(Date.now() - 1000 * 60 * 120).toISOString(), read: false,
  },
  {
    id: '4', type: 'error', title: 'Link Expired',
    message: 'Your affiliate link for Nike Air Max has expired. Generate a new one.',
    time: new Date(Date.now() - 1000 * 60 * 240).toISOString(), read: true,
  },
  {
    id: '5', type: 'success', title: 'Commission Paid',
    message: 'Your commission for May 2026 has been credited to your account.',
    time: new Date(Date.now() - 1000 * 60 * 480).toISOString(), read: true,
  },
  {
    id: '6', type: 'info', title: 'New Store Partner',
    message: 'We have partnered with Myntra. Start earning commissions on fashion sales!',
    time: new Date(Date.now() - 1000 * 60 * 600).toISOString(), read: true,
  },
  {
    id: '7', type: 'warning', title: 'Account Verification',
    message: 'Please verify your email address to continue receiving commissions.',
    time: new Date(Date.now() - 1000 * 60 * 1440).toISOString(), read: true,
  },
  {
    id: '8', type: 'info', title: 'Weekly Summary',
    message: 'You had 47 clicks this week with 12 conversions. Great performance!',
    time: new Date(Date.now() - 1000 * 60 * 2880).toISOString(), read: true,
  },
];

const typeStyles: Record<NotificationType, string> = {
  info: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
  success: 'bg-success/10 border-success/20 text-success',
  warning: 'bg-warning/10 border-warning/20 text-warning',
  error: 'bg-error/10 border-error/20 text-error',
};

const typeIcons: Record<NotificationType, typeof Info> = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
};

const filterTabs: { label: string; value: FilterTab }[] = [
  { label: 'All', value: 'all' },
  { label: 'Info', value: 'info' },
  { label: 'Success', value: 'success' },
  { label: 'Warning', value: 'warning' },
  { label: 'Error', value: 'error' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filtered = activeFilter === 'all'
    ? notifications
    : notifications.filter((n) => n.type === activeFilter);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('Notifications cleared');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Notifications</h1>
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-16 min-w-[24px] h-5 px-1.5 rounded-full bg-gradient-to-r from-primary to-accent text-[10px] font-bold text-white flex items-center justify-center shadow-lg shadow-primary/20">
                {unreadCount}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-muted hover:text-white hover:bg-white/10 transition-all"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Mark all read
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-muted hover:text-rose-400 hover:bg-rose-500/10 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <Filter className="w-4 h-4 text-muted shrink-0" />
        {filterTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveFilter(tab.value)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
              activeFilter === tab.value
                ? 'bg-primary/20 text-primary-light border border-primary/30'
                : 'text-muted hover:text-white bg-white/5 border border-transparent hover:border-white/10',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4"
          >
            <Bell className="w-8 h-8 text-muted" />
          </motion.div>
          <p className="text-lg font-medium text-white">No notifications</p>
          <p className="text-sm text-muted">You're all caught up!</p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2"
        >
          <AnimatePresence>
            {filtered.map((notification) => {
              const Icon = typeIcons[notification.type];
              return (
                <motion.div
                  key={notification.id}
                  layout
                  variants={itemVariants}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    'flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer hover:bg-white/[0.03]',
                    notification.read
                      ? 'border-white/5 bg-card/40'
                      : 'border-primary/20 bg-gradient-to-r from-primary/[0.03] to-accent/[0.02]',
                  )}
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((n) =>
                        n.id === notification.id ? { ...n, read: true } : n,
                      ),
                    );
                  }}
                >
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0',
                      typeStyles[notification.type],
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={cn(
                          'text-sm truncate',
                          notification.read ? 'text-muted' : 'text-white font-semibold',
                        )}
                      >
                        {notification.title}
                      </h3>
                      <span className="text-xs text-muted shrink-0">
                        {formatRelativeTime(notification.time)}
                      </span>
                    </div>
                    <p className="text-sm text-muted mt-0.5 line-clamp-2">
                      {notification.message}
                    </p>
                  </div>
                  {!notification.read && (
                    <span className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0 animate-pulse" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
