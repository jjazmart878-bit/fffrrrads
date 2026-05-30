import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import {
  Mail, Phone, MapPin, Clock, Send, ChevronDown,
  MessageSquare, HelpCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import FloatingBlob from '@/components/common/FloatingBlob';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@affilihub.com',
    detail: 'We respond within 24 hours',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    detail: 'Mon-Fri, 9AM-6PM EST',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Innovation Drive',
    detail: 'San Francisco, CA 94105',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Monday - Friday',
    detail: '9:00 AM - 6:00 PM EST',
  },
];

const faqs = [
  {
    question: 'How do affiliate links work?',
    answer: 'Affiliate links are special URLs that track the traffic and sales we send to partner stores. When you click an affiliate link and make a purchase, the store pays us a small commission at no extra cost to you. It\'s a win-win — you get great deals, and we earn a small referral fee that helps us keep the platform running.',
  },
  {
    question: 'How do I earn commissions?',
    answer: 'To earn commissions, simply sign up for a free account, browse our curated deals, and share your unique affiliate links with your audience. You\'ll earn a percentage of every sale made through your links. Our dashboard provides real-time tracking of your clicks, conversions, and earnings.',
  },
  {
    question: 'How often are products updated?',
    answer: 'Our team updates products and deals daily. We continuously monitor prices, add new products, and remove expired deals to ensure you always have access to the best offers. Premium members get access to real-time price alerts and exclusive early-bird deals.',
  },
  {
    question: 'How do I track my clicks?',
    answer: 'Your dashboard provides comprehensive analytics including click counts, conversion rates, earnings, and geographic data. You can filter by date range, product category, or affiliate network. All data is updated in real-time so you can optimize your strategy on the fly.',
  },
  {
    question: 'How do I contact support?',
    answer: 'You can reach our support team via the contact form on this page, email us directly at support@affilihub.com, or use the live chat feature available on the dashboard. Our typical response time is under 4 hours during business hours.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl bg-card border border-border/50 overflow-hidden transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white/5"
      >
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-primary-light mt-0.5 flex-shrink-0" />
          <span className="text-sm font-medium text-white">{faq.question}</span>
        </div>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-muted transition-transform duration-300 flex-shrink-0',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 pl-14">
          <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((r) => setTimeout(r, 1500));
    console.log('Contact form:', data);
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20"
    >
      <FloatingBlob color="#7C3AED" size={450} position={{ top: '-100px', right: '-100px' }} />
      <FloatingBlob color="#8B5CF6" size={350} position={{ bottom: '200px', left: '-80px' }} />

      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4" />
              Get in Touch
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-gradient">Contact Us</span>
            </h1>
            <p className="text-lg text-muted">
              Have a question, suggestion, or just want to say hello? We'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto"
          >
            <motion.div variants={itemVariants}>
              <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border/50 backdrop-blur-xl">
                <h2 className="text-xl font-bold text-white mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Name</label>
                    <input
                      {...register('name')}
                      placeholder="Your name"
                      className={cn(
                        'w-full px-4 py-3 bg-card-hover border rounded-xl text-white text-sm placeholder-muted focus:outline-none transition-all',
                        errors.name ? 'border-error/50 focus:border-error' : 'border-border/50 focus:border-primary/50'
                      )}
                    />
                    {errors.name && <p className="text-xs text-error mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Email</label>
                    <input
                      {...register('email')}
                      placeholder="your@email.com"
                      className={cn(
                        'w-full px-4 py-3 bg-card-hover border rounded-xl text-white text-sm placeholder-muted focus:outline-none transition-all',
                        errors.email ? 'border-error/50 focus:border-error' : 'border-border/50 focus:border-primary/50'
                      )}
                    />
                    {errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Subject</label>
                    <input
                      {...register('subject')}
                      placeholder="What is this about?"
                      className={cn(
                        'w-full px-4 py-3 bg-card-hover border rounded-xl text-white text-sm placeholder-muted focus:outline-none transition-all',
                        errors.subject ? 'border-error/50 focus:border-error' : 'border-border/50 focus:border-primary/50'
                      )}
                    />
                    {errors.subject && <p className="text-xs text-error mt-1">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Message</label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Tell us more about your inquiry..."
                      className={cn(
                        'w-full px-4 py-3 bg-card-hover border rounded-xl text-white text-sm placeholder-muted focus:outline-none transition-all resize-none',
                        errors.message ? 'border-error/50 focus:border-error' : 'border-border/50 focus:border-primary/50'
                      )}
                    />
                    {errors.message && <p className="text-xs text-error mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="w-5 h-5 text-primary-light" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{info.label}</h3>
                      <p className="text-sm text-white mt-0.5">{info.value}</p>
                      <p className="text-xs text-muted mt-0.5">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-card border border-border/50 overflow-hidden min-h-[200px] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-primary-light mx-auto mb-2" />
                  <p className="text-sm text-muted">Interactive Map</p>
                  <p className="text-xs text-muted">123 Innovation Drive, San Francisco, CA</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-muted">Quick answers to common questions about our platform.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
