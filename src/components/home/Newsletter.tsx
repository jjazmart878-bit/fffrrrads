import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && agreed) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <section className="relative py-12 overflow-hidden section-paw-bg">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-white/[0.02] border border-white/[0.06]"
        >
          <div className="relative z-10 p-8 md:p-16 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-14 h-14 mx-auto mb-6 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center"
            >
              <Mail className="w-6 h-6 text-primary-light" />
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Stay Ahead of the Deals
            </h2>
            <p className="text-neutral-500 text-sm md:text-base max-w-lg mx-auto mb-8">
              Join 100,000+ savvy shoppers. Get exclusive coupon codes, price drop alerts, 
              and flash sale notifications delivered to your inbox.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-left">
                  <p className="text-base font-semibold text-emerald-400">You're subscribed!</p>
                  <p className="text-sm text-neutral-500">Get ready for the best deals in your inbox.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <div className="flex items-center gap-2 p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-xl focus-within:border-primary/50 transition-all">
                  <Mail className="w-4 h-4 text-neutral-500 ml-3 shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none py-2.5"
                  />
                  <button
                    type="submit"
                    disabled={!agreed}
                    className={`px-5 py-2 text-sm font-medium rounded-lg transition-colors ${
                      agreed
                        ? 'btn-shimmer btn-paw text-white bg-primary hover:bg-primary/90'
                        : 'text-neutral-500 bg-white/5 cursor-not-allowed'
                    }`}
                  >
                    Subscribe
                    <Send className="w-3.5 h-3.5 inline ml-1.5" />
                  </button>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="peer sr-only"
                    />
                    <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                      agreed
                        ? 'bg-primary border-primary'
                        : 'bg-white/5 border-white/10 group-hover:border-white/20'
                    }`}>
                      {agreed && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <span className="text-xs text-neutral-500 group-hover:text-neutral-400 transition-colors text-left">
                    I agree to receive marketing emails and accept the{' '}
                    <a href="/privacy" className="text-primary-light hover:underline">Privacy Policy</a>
                  </span>
                </label>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
