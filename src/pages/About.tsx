import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target, Shield, Star, Zap, TrendingUp, ShoppingBag, MousePointerClick,
  ArrowRight, Quote, ChevronRight,
} from 'lucide-react';
import { FaXTwitter, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/common/AnimatedCounter';
import { useInView } from '@/hooks/useInView';

const stats = [
  { label: 'Years in Business', value: 5, suffix: '+' },
  { label: 'Products Listed', value: 50000, suffix: '+' },
  { label: 'Partner Stores', value: 2000, suffix: '+' },
  { label: 'Happy Users', value: 500000, suffix: '+' },
];

const values = [
  {
    icon: Target,
    title: 'Transparency',
    description: 'We believe in complete transparency. Every affiliate link is clearly marked, and we disclose our partnerships so you can shop with confidence.',
  },
  {
    icon: Star,
    title: 'Best Deals',
    description: 'Our team works around the clock to find and verify the best deals across thousands of products, ensuring you never miss a savings opportunity.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'Trust is our foundation. We partner only with reputable merchants and verify every deal before it appears on our platform.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We leverage cutting-edge technology to provide real-time price tracking, personalized recommendations, and seamless shopping experiences.',
  },
];

const team = [
  { name: 'Alex Rivera', role: 'CEO & Founder', avatar: 'AR', color: 'from-primary to-accent' },
  { name: 'Priya Sharma', role: 'CTO', avatar: 'PS', color: 'from-accent to-primary-light' },
  { name: 'Marcus Johnson', role: 'Head of Operations', avatar: 'MJ', color: 'from-primary-light to-primary' },
  { name: 'Emily Chen', role: 'Marketing Director', avatar: 'EC', color: 'from-accent to-primary' },
  { name: 'David Kim', role: 'Product Lead', avatar: 'DK', color: 'from-primary to-accent' },
  { name: 'Sarah Williams', role: 'Community Manager', avatar: 'SW', color: 'from-accent to-primary-light' },
];

const testimonials = [
  {
    quote: 'CouponKitty has completely transformed how I shop online. I\'ve saved over ₹25,000 in just three months. The price tracking feature is a game-changer!',
    author: 'Ananya Patel',
    role: 'Frequent Shopper',
    rating: 5,
  },
  {
    quote: 'As a content creator, CouponKitty\'s affiliate program is by far the best I\'ve used. The dashboard is intuitive and the commission rates are unbeatable.',
    author: 'James Wilson',
    role: 'Tech Blogger',
    rating: 5,
  },
  {
    quote: 'The transparency and trustworthiness of this platform sets it apart. I recommend CouponKitty to all my friends and family.',
    author: 'Lisa Thompson',
    role: 'Stay-at-home Mom',
    rating: 5,
  },
];

const steps = [
  {
    icon: MousePointerClick,
    title: 'Browse',
    description: 'Explore thousands of curated deals across hundreds of trusted stores and categories.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: ShoppingBag,
    title: 'Click',
    description: 'Click on any deal to get the best price through our verified affiliate links — at no extra cost.',
    gradient: 'from-accent to-primary-light',
  },
  {
    icon: TrendingUp,
    title: 'Save',
    description: 'Enjoy massive savings on every purchase while earning rewards and tracking your savings.',
    gradient: 'from-primary-light to-primary',
  },
];

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { ref: statsRef, isInView: statsInView } = useInView<HTMLDivElement>({ once: true });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20"
    >
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-10" />
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              About Us
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              About <span className="text-white">CouponKitty</span>
            </h1>
            <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
              We're on a mission to make smart shopping accessible to everyone. 
              Curating the best deals, empowering informed decisions, and helping you save more.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Our <span className="text-white">Story</span>
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  CouponKitty was born in 2024 from a simple observation: online shopping was becoming overwhelming. 
                  With thousands of stores, millions of products, and endless deals, consumers needed a trusted guide 
                  to navigate the chaos.
                </p>
                <p>
                  What started as a small blog tracking the best deals quickly grew into a comprehensive platform 
                  serving over 500,000 users. We partner with 2,000+ trusted stores to bring you verified deals, 
                  exclusive coupons, and real-time price comparisons.
                </p>
                <p>
                  Today, CouponKitty is the go-to destination for smart shoppers who want to save time and money. 
                  Our team of passionate deal-hunters, tech enthusiasts, and customer advocates work tirelessly 
                  to ensure every deal on our platform is genuine and valuable.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection className="relative">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20">
                <div className="aspect-[4/3] flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30">
                      <Target className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Our Mission</h3>
                    <p className="text-muted max-w-sm mx-auto">
                      Empowering every shopper with the tools, data, and deals they need to make confident, informed purchasing decisions.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/5 to-transparent" />
        <div ref={statsRef} className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all group"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                  {statsInView ? (
                    <AnimatedCounter to={stat.value} suffix={stat.suffix} duration={2} />
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                <p className="text-sm text-muted group-hover:text-white transition-colors">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It <span className="text-white">Works</span>
            </h2>
            <p className="text-muted">
              Start saving money in three simple steps. No complicated setup, no hidden fees.
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/30 via-accent/30 to-primary-light/30 -translate-y-1/2" />

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="text-center relative"
                >
                  <div className={cn(
                    'w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mx-auto mb-5 shadow-xl relative z-10',
                    step.gradient
                  )}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br blur-xl opacity-40"
                    style={{ background: `linear-gradient(135deg, var(--primary), var(--accent))` }}
                  />
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                  {i < steps.length - 1 && (
                    <ChevronRight className="hidden lg:block absolute top-8 -right-6 w-5 h-5 text-primary/40" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Our <span className="text-white">Values</span>
            </h2>
            <p className="text-muted">
              The principles that guide everything we do at CouponKitty.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Meet Our <span className="text-white">Team</span>
            </h2>
            <p className="text-muted">
              Passionate people dedicated to helping you save more.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all group"
              >
                <div className={cn(
                  'w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center mx-auto mb-4',
                  member.color
                )}>
                  <span className="text-lg font-bold text-white">{member.avatar}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-primary-light transition-colors">{member.name}</h3>
                <p className="text-sm text-muted mb-3">{member.role}</p>
                <div className="flex items-center justify-center gap-2">
                  {[FaXTwitter, FaGithub, FaLinkedin].map((Icon, j) => (
                    <a key={j} href="#" className="p-2 rounded-lg bg-white/5 text-muted hover:text-primary-light hover:bg-primary/10 transition-all">
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our Users <span className="text-white">Say</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all"
              >
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-sm text-muted leading-relaxed mb-4">"{t.quote}"</p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="p-6 sm:p-8 rounded-3xl bg-card border border-border/50">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-light" />
              Affiliate Disclosure
            </h2>
            <div className="space-y-3 text-sm text-muted leading-relaxed">
              <p>
                CouponKitty is a participant in various affiliate advertising programs designed to provide a means 
                for us to earn fees by linking to partner stores and products. When you click on an affiliate link 
                on our platform and make a purchase, we may earn a small commission at no additional cost to you.
              </p>
              <p>
                Our team carefully researches and verifies all deals before featuring them on our platform. 
                However, we cannot guarantee the availability, accuracy, or prices of deals offered by third-party merchants. 
                All prices and discounts are subject to change without notice.
              </p>
              <p>
                We are committed to transparency. All affiliate links on our platform are clearly marked, 
                and we only partner with reputable merchants that meet our quality standards. 
                If you have any questions about our affiliate relationships, please contact us.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-transparent" />
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <AnimatedSection className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Start Saving <span className="text-white">Today</span>
            </h2>
            <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
              Join 500,000+ smart shoppers who are already saving money with CouponKitty.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/register"
                className="btn-shimmer btn-paw px-8 py-3.5 text-base font-semibold text-white bg-primary rounded-xl hover:bg-primary-light transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 flex items-center gap-2"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="px-8 py-3.5 text-base font-semibold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
              >
                Browse Deals
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </motion.div>
  );
}
