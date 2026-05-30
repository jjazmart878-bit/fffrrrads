import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Calendar, User, Clock, Tag, Share2, Link as LinkIcon,
  ChevronRight, ChevronLeft, MessageCircle, Heart, Bookmark, Copy, Check,
} from 'lucide-react';
import { FaXTwitter, FaFacebook, FaLinkedin } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { cn, formatDate } from '@/lib/utils';
import FloatingBlob from '@/components/common/FloatingBlob';

const post = {
  id: '1',
  title: 'Top 10 Online Shopping Deals You Can\'t Miss This Month',
  slug: 'top-10-online-shopping-deals',
  content: `
## Introduction

Shopping online has never been more exciting. With countless deals, discounts, and affiliate offers available at your fingertips, finding the best prices requires strategy and timing. In this comprehensive guide, we'll explore the top 10 deals that are absolutely worth your attention this month.

## Why Timing Matters in Online Shopping

The best deals often appear during specific times of the year. Understanding seasonal sales cycles can help you plan your purchases strategically. Major shopping events like Black Friday, Cyber Monday, and End of Season sales offer discounts that can save you up to 70% on your favorite products.

## 1. Electronics & Gadgets

This month's electronics deals are particularly impressive. From premium laptops to smart home devices, retailers are offering significant discounts on last year's models. Look for bundle deals that include accessories at no additional cost.

## 2. Fashion & Apparel

Seasonal transitions bring incredible fashion deals. Online stores are clearing out their spring collections to make way for summer arrivals. This is the perfect time to invest in quality pieces at fraction of their original price.

## 3. Home & Kitchen

Home improvement and kitchen gadgets are seeing some of the steepest discounts this month. From air fryers to smart home assistants, the deals are too good to ignore. Many stores are offering additional coupon codes on top of already discounted prices.

## 4. Beauty & Personal Care

Beauty enthusiasts will love this month's selection. Premium skincare brands are offering up to 40% off, and many stores include free samples with every purchase. Subscribe to newsletters for exclusive member-only deals.

## 5. Fitness & Sports Equipment

With the new season, many people are refreshing their fitness routines. Exercise equipment, activewear, and sports accessories are heavily discounted. Check affiliate links for the best combination of price and quality.

## How to Maximize Your Savings

Using affiliate links is one of the smartest ways to save money while shopping online. When you click through affiliate links, you not only get access to exclusive deals but also support the platforms that curate these offers for you.

Start by comparing prices across multiple platforms. Use price tracking tools to monitor historical prices and set alerts for your desired items. Sign up for newsletters from your favorite stores to receive exclusive coupon codes.

## The Future of Online Shopping

As we move further into 2026, artificial intelligence is revolutionizing the shopping experience. Personalized recommendations, dynamic pricing alerts, and virtual try-ons are becoming standard features. Smart shoppers who leverage these tools consistently save more.

## Conclusion

Whether you're looking for electronics, fashion, home goods, or anything in between, this month's selection of deals has something for everyone. Remember to use affiliate links to maximize your savings and support the content creators you trust.
  `,
  excerpt: 'Discover the hottest deals and hidden discounts available this month. Our curated list of top 10 online shopping deals will help you save big on everything from electronics to fashion.',
  coverImage: 'https://picsum.photos/seed/blog-hero/1600/800',
  author: 'Sarah Johnson',
  tags: ['shopping', 'deals', 'guide', 'electronics', 'fashion', 'savings'],
  readTime: 7,
  publishedAt: '2026-05-15T10:00:00Z',
  category: 'Shopping Tips',
};

const relatedPosts = Array.from({ length: 3 }, (_, i) => ({
  id: `related-${i + 1}`,
  title: ['How AI is Changing Online Shopping', 'Best Budget Gadgets of 2026', 'Complete Guide to Cashback Rewards'][i],
  slug: `related-${i + 1}`,
  excerpt: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  coverImage: `https://picsum.photos/seed/related${i + 1}/400/250`,
  author: ['Alex Rivera', 'Priya Sharma', 'Mike Chen'][i],
  tags: [['ai', 'tech'], ['budget', 'gadgets'], ['cashback', 'rewards']][i],
  readTime: [5, 4, 6][i],
  publishedAt: new Date(Date.now() - (i + 1) * 86400000 * 3).toISOString(),
}));

const comments = [
  { id: 'c1', author: 'Rahul K.', avatar: '', content: 'Great article! I found the tips about price tracking very useful. I have been using this strategy for months and saved over ₹15,000.', date: '2026-05-16T08:30:00Z', likes: 12 },
  { id: 'c2', author: 'Priya S.', avatar: '', content: 'I would add that subscribing to store newsletters often gives you access to exclusive coupon codes that are not publicly available.', date: '2026-05-16T10:15:00Z', likes: 8 },
];

function TableOfContents({ content }: { content: string }) {
  const headings = useMemo(() => {
    const lines = content.split('\n');
    return lines
      .filter((line) => line.startsWith('## '))
      .map((line) => ({
        text: line.replace(/^## /, ''),
        id: line.replace(/^## /, '').toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
      }));
  }, [content]);

  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav className="space-y-1">
      <h4 className="text-sm font-semibold text-white mb-3">Table of Contents</h4>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={cn(
            'block px-3 py-1.5 text-sm rounded-lg transition-all',
            activeId === heading.id
              ? 'text-primary-light bg-primary/10 font-medium'
              : 'text-muted hover:text-white hover:bg-white/5'
          )}
        >
          {heading.text}
        </a>
      ))}
    </nav>
  );
}

function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    { name: 'X (Twitter)', icon: FaXTwitter, href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, color: 'hover:bg-blue-500/10 hover:text-blue-400' },
    { name: 'Facebook', icon: FaFacebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, color: 'hover:bg-blue-600/10 hover:text-blue-500' },
    { name: 'LinkedIn', icon: FaLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, color: 'hover:bg-blue-700/10 hover:text-blue-400' },
  ];

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'p-2.5 rounded-xl bg-card border border-border/50 text-muted transition-all',
            link.color
          )}
          aria-label={`Share on ${link.name}`}
        >
          <link.icon className="w-4 h-4" />
        </a>
      ))}
      <button
        onClick={copyLink}
        className={cn(
          'p-2.5 rounded-xl border transition-all',
          copied
            ? 'bg-success/10 border-success/30 text-success'
            : 'bg-card border-border/50 text-muted hover:text-white hover:border-primary/30'
        )}
        aria-label="Copy link"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}

function renderContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactElement[] = [];
  let inList = false;
  let listItems: string[] = [];

  lines.forEach((line, i) => {
    if (line.startsWith('## ')) {
      if (inList) {
        elements.push(<ul key={`list-${i}`} className="space-y-2 my-4 list-disc list-inside text-muted leading-relaxed">{listItems.map((item, j) => <li key={j}>{item}</li>)}</ul>);
        listItems = [];
        inList = false;
      }
      const id = line.replace(/^## /, '').toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      elements.push(
        <h2 key={`h2-${i}`} id={id} className="text-2xl font-bold text-white mt-10 mb-4 scroll-mt-24">
          {line.replace(/^## /, '')}
        </h2>
      );
    } else if (line.startsWith('- ')) {
      inList = true;
      listItems.push(line.replace(/^- /, ''));
    } else if (line.trim() === '') {
      if (inList) {
        elements.push(<ul key={`list-${i}`} className="space-y-2 my-4 list-disc list-inside text-muted leading-relaxed">{listItems.map((item, j) => <li key={j}>{item}</li>)}</ul>);
        listItems = [];
        inList = false;
      }
    } else if (!line.startsWith('#')) {
      if (inList) {
        elements.push(<ul key={`list-${i}`} className="space-y-2 my-4 list-disc list-inside text-muted leading-relaxed">{listItems.map((item, j) => <li key={j}>{item}</li>)}</ul>);
        listItems = [];
        inList = false;
      }
      elements.push(
        <p key={`p-${i}`} className="text-muted leading-relaxed mb-4 text-[15px]">
          {line}
        </p>
      );
    }
  });

  if (inList) {
    elements.push(<ul key="list-final" className="space-y-2 my-4 list-disc list-inside text-muted leading-relaxed">{listItems.map((item, j) => <li key={j}>{item}</li>)}</ul>);
  }

  return elements;
}

export default function BlogPost() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = `${post.title} | CouponKitty Blog`;
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-20"
    >
      <FloatingBlob color="#7C3AED" size={500} position={{ top: '-150px', right: '-80px' }} />

      <section className="relative">
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <nav className="flex items-center gap-2 text-sm text-muted mb-4">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-primary-light truncate">{post.title}</span>
              </nav>

              <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-full mb-4">
                {post.category}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.readTime} min read
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[1fr_250px] lg:gap-10">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="prose-content min-w-0"
            >
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
                <ShareButtons url={window.location.href} title={post.title} />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    className={cn(
                      'p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-sm',
                      liked
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        : 'bg-card border-border/50 text-muted hover:text-white hover:border-primary/30'
                    )}
                  >
                    <Heart className={cn('w-4 h-4', liked && 'fill-rose-400')} />
                    <span>12</span>
                  </button>
                  <button
                    onClick={() => {
                      setSaved(!saved);
                      toast.success(saved ? 'Removed from saved' : 'Article saved!');
                    }}
                    className={cn(
                      'p-2.5 rounded-xl border transition-all',
                      saved
                        ? 'bg-primary/10 border-primary/30 text-primary-light'
                        : 'bg-card border-border/50 text-muted hover:text-white hover:border-primary/30'
                    )}
                  >
                    <Bookmark className={cn('w-4 h-4', saved && 'fill-primary-light')} />
                  </button>
                </div>
              </div>

              <div className="text-[15px] leading-relaxed space-y-1">
                {renderContent(post.content)}
              </div>

              <div className="mt-10 pt-6 border-t border-border/50">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="w-4 h-4 text-muted" />
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?search=${tag}`}
                      className="px-3 py-1.5 text-xs font-medium text-primary-light bg-primary/10 rounded-lg hover:bg-primary/20 transition-all"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-card border border-border/50 flex flex-col sm:flex-row items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">
                    {post.author.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">{post.author}</h4>
                  <p className="text-sm text-muted leading-relaxed">
                    Sarah is a seasoned shopping expert with over 8 years of experience in e-commerce and affiliate marketing. She helps consumers find the best deals and make informed purchasing decisions.
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary-light" />
                  Comments ({comments.length})
                </h3>
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-4 rounded-2xl bg-card border border-border/50">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 text-sm font-bold text-white">
                          {comment.author[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-semibold text-white">{comment.author}</h4>
                            <span className="text-xs text-muted">{formatDate(comment.date)}</span>
                          </div>
                          <p className="text-sm text-muted leading-relaxed">{comment.content}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button className="text-xs text-muted hover:text-primary-light transition-colors flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5" />
                              {comment.likes}
                            </button>
                            <button className="text-xs text-muted hover:text-primary-light transition-colors">Reply</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-6 rounded-2xl bg-card border border-border/50">
                  <h4 className="text-sm font-semibold text-white mb-3">Leave a Comment</h4>
                  <textarea
                    placeholder="Share your thoughts..."
                    rows={3}
                    className="w-full px-4 py-3 bg-card-hover border border-border/50 rounded-xl text-white text-sm placeholder-muted focus:outline-none focus:border-primary/50 transition-all resize-none mb-3"
                  />
                  <button className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20">
                    Post Comment
                  </button>
                </div>
              </div>
            </motion.article>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <div className="p-4 rounded-2xl bg-card border border-border/50">
                  <TableOfContents content={post.content} />
                </div>

                <div className="p-4 rounded-2xl bg-card border border-border/50">
                  <h4 className="text-sm font-semibold text-white mb-3">Share</h4>
                  <ShareButtons url={window.location.href} title={post.title} />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Related Articles</h2>
            <Link
              to="/blog"
              className="text-sm font-medium text-primary-light hover:text-white transition-colors flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((rp, i) => (
              <motion.div
                key={rp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to={`/blog/${rp.slug}`} className="block group">
                  <div className="rounded-2xl overflow-hidden bg-card border border-border/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-500">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={rp.coverImage}
                        alt={rp.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span>{rp.author}</span>
                        <span>·</span>
                        <span>{rp.readTime} min read</span>
                      </div>
                      <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-primary-light transition-colors line-clamp-2">
                        {rp.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
