import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ShoppingBag, Store, Users, Wallet, Tag, MousePointerClick, RefreshCw, Clock, TrendingUp, ChevronRight } from 'lucide-react';
import PawPrint from '@/components/common/PawPrint';

export default function Hero() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-[auto] lg:min-h-screen flex items-start overflow-hidden section-paw-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-background to-card" />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] bg-primary/[0.04] rounded-full blur-[150px]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          // Row 1 - top
          { t: '5%', l: '3%', s: 10, o: 0.04, d: '0s' },
          { t: '2%', l: '20%', s: 6, o: 0.05, d: '1.5s' },
          { t: '6%', l: '38%', s: 8, o: 0.03, d: '0.8s' },
          { t: '3%', l: '55%', s: 5, o: 0.06, d: '2.2s' },
          { t: '7%', l: '72%', s: 9, o: 0.035, d: '1s' },
          { t: '4%', l: '88%', s: 7, o: 0.05, d: '3s' },
          // Row 2
          { t: '15%', l: '10%', s: 7, o: 0.05, d: '0.5s' },
          { t: '18%', l: '28%', s: 12, o: 0.025, d: '2.8s' },
          { t: '14%', l: '48%', s: 6, o: 0.04, d: '1.2s' },
          { t: '17%', l: '65%', s: 8, o: 0.045, d: '0.3s' },
          { t: '13%', l: '82%', s: 5, o: 0.06, d: '2s' },
          // Row 3
          { t: '26%', l: '5%', s: 5, o: 0.06, d: '1.8s' },
          { t: '28%', l: '22%', s: 9, o: 0.03, d: '3.2s' },
          { t: '24%', l: '40%', s: 7, o: 0.04, d: '0.7s' },
          { t: '27%', l: '58%', s: 11, o: 0.02, d: '2.5s' },
          { t: '25%', l: '75%', s: 6, o: 0.05, d: '1.4s' },
          { t: '29%', l: '92%', s: 8, o: 0.035, d: '0.1s' },
          // Row 4
          { t: '36%', l: '12%', s: 8, o: 0.035, d: '2.2s' },
          { t: '38%', l: '32%', s: 5, o: 0.06, d: '0.9s' },
          { t: '35%', l: '50%', s: 10, o: 0.025, d: '3.5s' },
          { t: '39%', l: '68%', s: 7, o: 0.04, d: '1.7s' },
          { t: '37%', l: '85%', s: 6, o: 0.05, d: '0.4s' },
          // Row 5
          { t: '46%', l: '3%', s: 6, o: 0.05, d: '1.1s' },
          { t: '48%', l: '18%', s: 11, o: 0.02, d: '2.9s' },
          { t: '44%', l: '35%', s: 7, o: 0.04, d: '0.6s' },
          { t: '47%', l: '55%', s: 9, o: 0.03, d: '1.9s' },
          { t: '45%', l: '72%', s: 5, o: 0.06, d: '3.8s' },
          { t: '49%', l: '90%', s: 8, o: 0.035, d: '2.4s' },
          // Row 6
          { t: '56%', l: '8%', s: 9, o: 0.03, d: '0.2s' },
          { t: '58%', l: '25%', s: 6, o: 0.05, d: '2.6s' },
          { t: '55%', l: '42%', s: 12, o: 0.02, d: '1.3s' },
          { t: '59%', l: '60%', s: 7, o: 0.04, d: '3.1s' },
          { t: '57%', l: '78%', s: 5, o: 0.06, d: '0.8s' },
          // Row 7
          { t: '66%', l: '15%', s: 7, o: 0.04, d: '1.6s' },
          { t: '68%', l: '30%', s: 10, o: 0.025, d: '3.4s' },
          { t: '65%', l: '48%', s: 6, o: 0.05, d: '0.5s' },
          { t: '69%', l: '65%', s: 8, o: 0.035, d: '2.1s' },
          { t: '67%', l: '83%', s: 9, o: 0.03, d: '1s' },
          // Row 8 - bottom
          { t: '76%', l: '5%', s: 5, o: 0.06, d: '2.7s' },
          { t: '78%', l: '22%', s: 8, o: 0.035, d: '0.9s' },
          { t: '75%', l: '40%', s: 7, o: 0.04, d: '3.6s' },
          { t: '79%', l: '58%', s: 11, o: 0.02, d: '1.5s' },
          { t: '77%', l: '75%', s: 6, o: 0.05, d: '2.3s' },
          { t: '80%', l: '92%', s: 10, o: 0.025, d: '0.7s' },
          // Row 9 - very bottom
          { t: '87%', l: '12%', s: 8, o: 0.035, d: '3.3s' },
          { t: '89%', l: '32%', s: 6, o: 0.05, d: '1.2s' },
          { t: '86%', l: '50%', s: 9, o: 0.03, d: '2.8s' },
          { t: '90%', l: '68%', s: 5, o: 0.06, d: '0.4s' },
          { t: '88%', l: '85%', s: 7, o: 0.04, d: '1.9s' },
          // Row 10 - edges
          { t: '95%', l: '3%', s: 6, o: 0.05, d: '2.5s' },
          { t: '97%', l: '45%', s: 10, o: 0.025, d: '0.6s' },
          { t: '94%', l: '78%', s: 8, o: 0.035, d: '3.7s' },
        ].map((paw, i) => (
          <svg
            key={i}
            className="absolute text-primary animate-paw-float"
            style={{
              top: paw.t,
              left: paw.l,
              width: `${paw.s * 4}px`,
              height: `${paw.s * 4}px`,
              opacity: paw.o,
              animationDelay: paw.d,
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="12" cy="16" r="4.5" /><circle cx="3" cy="7" r="2.2" /><circle cx="7.5" cy="3" r="2.2" /><circle cx="16.5" cy="3" r="2.2" /><circle cx="21" cy="7" r="2.2" />
          </svg>
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 w-full">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 pb-8 lg:pb-12 pt-4 lg:pt-8">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-16 lg:gap-24 items-start lg:items-center">
            {/* Left Column */}
            <div className="max-w-xl">
              <div className="relative overflow-hidden rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl p-5 sm:p-7">
                <div className="absolute inset-0 pointer-events-none animate-light-sweep" />
                <div className="relative z-10 hero-paw-bg !opacity-[0.015]">
                  <svg width="600" height="600" viewBox="0 0 200 200" fill="currentColor" className="w-full h-full text-primary">
                    <circle cx="100" cy="140" r="35" />
                    <circle cx="30" cy="60" r="18" />
                    <circle cx="65" cy="30" r="18" />
                    <circle cx="135" cy="30" r="18" />
                    <circle cx="170" cy="60" r="18" />
                  </svg>
                </div>
                <div className="relative z-20 space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0, 1] }}
                  >
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-xs font-medium text-primary-light">India's #1 Affiliate Deals Platform</span>
                    </div>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0, 1] }}
                    className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.1] tracking-tight"
                  >
                    <span className="text-white">Discover Premium Deals</span>
                    <br />
                    <span className="text-primary-light">From India's Top Stores</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0, 1] }}
                    className="text-base sm:text-lg text-neutral-400 leading-relaxed"
                  >
                    Your premium destination for curated deals, exclusive coupons, and real-time price drops from 50+ trusted Indian stores.
                  </motion.p>

                  <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
                    onSubmit={handleSearch}
                  >
                    <div className="search-glow flex items-center gap-2 p-1.5 bg-card/80 border border-white/10 rounded-xl transition-all duration-300 focus-within:!border-primary/40">
                      <PawPrint className="ml-3 shrink-0 text-neutral-500" size={16} variant="outline" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Find deals, coupons, and kitty-approved offers..."
                        className="flex-1 bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none py-2.5"
                      />
                      <button
                        type="submit"
                        className="btn-shimmer btn-paw px-5 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-all hover:scale-[1.02]"
                      >
                        Search
                      </button>
                    </div>
                  </motion.form>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.1, 0, 1] }}
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <Link
                      to="/products"
                      className="btn-shimmer btn-paw px-6 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-all hover:scale-[1.02] inline-flex items-center gap-2"
                    >
                      Explore Deals
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/stores"
                      className="px-6 py-2.5 text-sm font-medium text-neutral-300 border border-white/10 hover:border-white/20 rounded-lg transition-all hover:scale-[1.02]"
                    >
                      Browse Stores
                    </Link>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5, ease: [0.25, 0.1, 0, 1] }}
                    className="grid grid-cols-3 sm:flex sm:items-center gap-2 sm:gap-6 md:gap-8 p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                  >
                    {[
                      { value: '10K+', label: 'Products', icon: ShoppingBag },
                      { value: '50+', label: 'Stores', icon: Store },
                      { value: '100K+', label: 'Users', icon: Users },
                    ].map((stat, i) => (
                      <div key={stat.label} className="flex items-center gap-2 sm:gap-3">
                        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 relative overflow-hidden">
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 opacity-20">
                            <PawPrint size={12} />
                          </div>
                          <stat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-light relative z-10" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-white">{stat.value}</div>
                          <p className="text-[10px] sm:text-xs text-neutral-500">{stat.label}</p>
                        </div>
                        {i < 2 && <div className="hidden sm:block w-px h-8 bg-white/[0.06] ml-2 sm:ml-0" />}
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0, 1] }}
              className="block space-y-3"
            >
              {/* Today's Overview */}
              <div className="p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <span className="relative flex w-2 h-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-neutral-300">Today's Overview</span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">LIVE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[10px] text-neutral-500">
                      <Clock className="w-3 h-3" />
                      Updated 1m ago
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Total Savings', value: '₹2.4L+', sub: '+12.5%', trend: 'up', icon: Wallet, accent: 'from-emerald-500 to-teal-500', progress: 78 },
                    { label: 'Active Coupons', value: '1,423', sub: '+8.3%', trend: 'up', icon: Tag, accent: 'from-purple-500 to-pink-500', progress: 65 },
                    { label: "Today's Clicks", value: '12.8K', sub: '42/min avg', trend: 'neutral', icon: MousePointerClick, accent: 'from-blue-500 to-cyan-500', progress: 45 },
                    { label: 'Live Users', value: '234', sub: 'Active now', trend: 'up', icon: Users, accent: 'from-amber-500 to-orange-500', progress: 90 },
                  ].map((stat) => (
                    <div key={stat.label} className="group p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-medium text-neutral-500 tracking-wide uppercase">{stat.label}</span>
                        <stat.icon className="w-3.5 h-3.5 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
                      </div>
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="text-xl font-bold text-white tracking-tight">{stat.value}</span>
                        <span className={`text-[11px] font-semibold ${stat.trend === 'up' ? 'text-emerald-400' : 'text-neutral-500'}`}>
                          <span className="inline-block mr-0.5">{stat.trend === 'up' ? '↑' : '→'}</span>
                          {stat.sub}
                        </span>
                      </div>
                      <div className="relative h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${stat.accent} transition-all duration-500 group-hover:opacity-80`}
                          style={{ width: `${stat.progress}%` }}
                        />
                        <div
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"
                          style={{ width: `${stat.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-white/[0.04] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] text-neutral-500">
                    <TrendingUp className="w-3 h-3" />
                    Stats refresh in 22s
                  </div>
                  <button className="text-[10px] text-primary-light hover:text-white transition-colors flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" />
                    Refresh
                  </button>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                    </span>
                    <h4 className="text-xs font-semibold tracking-wide text-neutral-300">Recent Activity</h4>
                    <span className="text-[9px] text-neutral-600 bg-white/[0.03] px-1.5 py-0.5 rounded">3 new</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                      <span className="relative flex w-1 h-1">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1 w-1 bg-emerald-400" />
                      </span>
                      <span className="text-[9px] font-medium">42</span>
                      <span className="text-neutral-600 font-normal">clicks/min</span>
                    </span>
                    <div className="w-px h-3 bg-white/[0.06]" />
                    <button className="text-[10px] text-primary-light hover:text-white transition-colors flex items-center gap-0.5">View all <ChevronRight className="w-3 h-3" /></button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {[
                    { user: 'Rahul K.', initial: 'R', gradient: 'from-violet-500 to-purple-700', action: 'purchased', product: 'Sony WH-1000XM5', store: 'Amazon', storeColor: 'text-orange-400', time: 'just now', amount: '₹24,990', type: 'purchase' },
                    { user: 'Priya S.', initial: 'P', gradient: 'from-pink-500 to-rose-600', action: 'saved', product: 'iPhone 15 Pro Max', store: 'Flipkart', storeColor: 'text-blue-400', time: '2m ago', amount: null, type: 'save' },
                    { user: 'Amit R.', initial: 'A', gradient: 'from-emerald-500 to-teal-600', action: 'clicked', product: 'MacBook Air M3', store: 'Tata CLiQ', storeColor: 'text-cyan-400', time: '4m ago', amount: null, type: 'click' },
                    { user: 'Sneha M.', initial: 'S', gradient: 'from-amber-500 to-orange-600', action: 'used coupon', product: 'Nike Air Max', store: 'Myntra', storeColor: 'text-pink-400', time: '6m ago', amount: '₹1,200 off', type: 'coupon' },
                  ].map((item, idx) => (
                    <div key={idx} className="group relative flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.02] transition-all">
                      <div className="relative shrink-0">
                        <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-black/20`}>
                          {item.initial}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-card border border-white/[0.06] flex items-center justify-center">
                          <div className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-emerald-400' : 'bg-neutral-600'}`} />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-neutral-200">{item.user}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.04] font-medium ${
                            item.type === 'purchase' ? 'text-emerald-400' : item.type === 'save' ? 'text-pink-400' : item.type === 'coupon' ? 'text-amber-400' : 'text-blue-400'
                          }`}>
                            {item.action}
                          </span>
                          {item.amount && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                              {item.amount}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-400 truncate mt-0.5">{item.product}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[9px] font-medium ${item.storeColor}`}>{item.store}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[10px] text-neutral-600 font-medium">{idx === 0 ? 'Now' : item.time}</span>
                        <div className="flex items-center gap-0.5">
                          <svg className={`w-3 h-3 ${idx === 0 ? 'text-blue-400' : 'text-neutral-700'}`} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                          <svg className={`w-3 h-3 ${idx <= 1 ? 'text-blue-400' : 'text-neutral-700'}`} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-white/[0.04]">
                  <div className="flex items-center justify-between mb-2 text-[10px] text-neutral-500">
                    <div className="flex items-center gap-2.5">
                      <div className="flex -space-x-1.5">
                        {[['from-violet-500 to-purple-700', 'R'], ['from-pink-500 to-rose-600', 'P'], ['from-emerald-500 to-teal-600', 'A'], ['from-amber-500 to-orange-600', 'S']].map(([g, i]) => (
                          <div key={i} className={`w-4 h-4 rounded-full bg-gradient-to-br ${g} flex items-center justify-center text-[6px] font-bold text-white border border-card ring-1 ring-white/[0.04]`}>
                            {i}
                          </div>
                        ))}
                      </div>
                      <span className="font-medium">234 <span className="text-neutral-600 font-normal">active shoppers</span></span>
                    </div>
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Across 50+ stores</span>
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {['Amazon', 'Flipkart', 'Myntra', 'Ajio'].map((store) => (
                      <span key={store} className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.04] text-[9px] text-neutral-500 font-medium">
                        {store}
                      </span>
                    ))}
                    <span className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.04] text-[9px] text-neutral-600">+46</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
