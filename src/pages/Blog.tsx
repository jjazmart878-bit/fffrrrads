import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Tags, FolderOpen, BookOpen, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import BlogCard from '@/components/blog/BlogCard';
import FloatingBlob from '@/components/common/FloatingBlob';

const categories = [
  'All',
  'Shopping Tips',
  'Deals',
  'Product Reviews',
  'Guides',
  'Tech',
  'Lifestyle',
];

const categoriesWithCount = categories.map((c, i) => ({
  name: c,
  count: Math.floor(Math.random() * 20) + 3,
}));

const allPosts = Array.from({ length: 18 }, (_, i) => ({
  id: `post-${i + 1}`,
  title: [
    'Top 10 Online Shopping Deals You Can\'t Miss This Month',
    'How to Save Money with Affiliate Links: A Complete Guide',
    'Best Budget Smartphones Under ₹15,000 in 2026',
    'The Ultimate Guide to Cashback and Rewards Programs',
    'Why Smart Shoppers Use Affiliate Links to Save More',
    'Latest Tech Gadgets That Are Worth Your Money',
    'Seasonal Shopping Guide: When to Buy for Maximum Savings',
    'How to Spot Fake Discounts and Real Deals Online',
    'Best Online Stores for Affordable Home Decor',
    'The Rise of AI Shopping Assistants in 2026',
    '10 Must-Have Productivity Tools for Remote Workers',
    'How to Build a Capsule Wardrobe on a Budget',
    'Best Fitness Gear for Home Workouts in 2026',
    'Eco-Friendly Products That Save You Money',
    'The Complete Guide to Price Tracking Tools',
    'How Affiliate Marketing Works for Shoppers',
    'Best Laptops for Students Under ₹50,000',
    'Holiday Shopping Guide: Save Big with These Tips',
  ][i],
  slug: `post-${i + 1}`,
  excerpt: 'Discover the best strategies and tips to maximize your savings while shopping online. Learn how affiliate links can help you find the best deals and earn rewards...',
  coverImage: `https://picsum.photos/seed/blog${i + 1}/800/450`,
  author: ['Sarah Johnson', 'Alex Rivera', 'Priya Sharma', 'Mike Chen', 'Emma Wilson'][i % 5],
  tags: [['shopping', 'deals'], ['guide', 'savings'], ['tech', 'reviews'], ['rewards', 'cashback'], ['savings', 'tips'], ['gadgets', 'tech']][i % 6],
  readTime: [3, 5, 7, 4, 6, 8][i % 6],
  publishedAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
  category: categories[i % (categories.length - 1) + 1],
}));

const popularPosts = allPosts.slice(0, 4).map((p) => ({
  ...p,
  views: Math.floor(Math.random() * 5000) + 500,
}));

const tagCloud = [
  'shopping', 'deals', 'tech', 'savings', 'guide', 'reviews',
  'cashback', 'trending', 'budget', 'rewards', 'gadgets', 'lifestyle',
  'productivity', 'fitness', 'eco-friendly', 'travel', 'fashion', 'food',
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  const featuredPost = allPosts[0];

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    }).slice(1);
  }, [activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen pt-20 section-paw-bg">
      <FloatingBlob color="#7C3AED" size={400} position={{ top: '-100px', right: '-100px' }} />
      <FloatingBlob color="#8B5CF6" size={350} position={{ bottom: '-100px', left: '-100px' }} />

      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Our Blog
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-gradient">Latest Insights & Deals</span>
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Expert tips, shopping guides, and the best deals curated to help you save more.
            </p>

            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3.5 bg-card border border-border/50 rounded-2xl text-white placeholder-muted focus:outline-none focus:border-primary/50 focus:bg-card-hover transition-all text-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-8">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {categoriesWithCount.map((cat) => (
              <button
                key={cat.name}
                onClick={() => handleCategoryChange(cat.name)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 flex-shrink-0',
                  activeCategory === cat.name
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-card border border-border/50 text-muted hover:text-white hover:border-primary/30'
                )}
              >
                {cat.name}
                <span className={cn(
                  'text-xs px-1.5 py-0.5 rounded-md',
                  activeCategory === cat.name ? 'bg-white/20 text-white' : 'bg-white/5 text-muted'
                )}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          {activeCategory === 'All' && !searchQuery && (
            <div className="mb-12">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-light" />
                Featured Post
              </h2>
              <BlogCard post={featuredPost} featured index={0} />
            </div>
          )}

          <div className="lg:grid lg:grid-cols-3 lg:gap-10">
            <div className="lg:col-span-2">
              {paginatedPosts.length > 0 ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {paginatedPosts.map((post, i) => (
                      <BlogCard key={post.id} post={post} index={i} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 text-sm font-medium rounded-xl bg-card border border-border/50 text-muted hover:text-white hover:border-primary/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      >
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCurrentPage(i + 1)}
                          className={cn(
                            'w-10 h-10 text-sm font-medium rounded-xl transition-all',
                            currentPage === i + 1
                              ? 'bg-primary text-white shadow-lg shadow-primary/20'
                              : 'bg-card border border-border/50 text-muted hover:text-white hover:border-primary/30'
                          )}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 text-sm font-medium rounded-xl bg-card border border-border/50 text-muted hover:text-white hover:border-primary/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-20 h-20 rounded-2xl bg-card border border-border/50 flex items-center justify-center mb-6">
                    <FileText className="w-10 h-10 text-muted" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">No articles found</h3>
                  <p className="text-muted max-w-md">
                    {searchQuery
                      ? `No results for "${searchQuery}". Try a different search term.`
                      : 'No articles in this category yet. Check back soon!'}
                  </p>
                  {(searchQuery || activeCategory !== 'All') && (
                    <button
                      onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                      className="mt-6 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-xl hover:from-primary-light hover:to-primary transition-all shadow-lg shadow-primary/20"
                    >
                      Reset Filters
                    </button>
                  )}
                </motion.div>
              )}
            </div>

            <aside className="hidden lg:block space-y-8 mt-10 lg:mt-0">
              <div className="sticky top-28 space-y-8">
                <div className="p-5 rounded-2xl bg-card border border-border/50">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-primary-light" />
                    Popular Posts
                  </h3>
                  <div className="space-y-4">
                    {popularPosts.map((post, i) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.slug}`}
                        className="flex gap-3 group"
                      >
                        <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-card-hover">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-medium text-white leading-snug line-clamp-2 group-hover:text-primary-light transition-colors">
                            {post.title}
                          </h4>
                          <p className="text-xs text-muted mt-1">
                            {post.views.toLocaleString()} views
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-card border border-border/50">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <FolderOpen className="w-4 h-4 text-primary-light" />
                    Categories
                  </h3>
                  <div className="space-y-2">
                    {categoriesWithCount.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => handleCategoryChange(cat.name)}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all',
                          activeCategory === cat.name
                            ? 'bg-primary/10 text-primary-light'
                            : 'text-muted hover:text-white hover:bg-white/5'
                        )}
                      >
                        <span>{cat.name}</span>
                        <span className="text-xs text-muted">{cat.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-card border border-border/50">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                    <Tags className="w-4 h-4 text-primary-light" />
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tagCloud.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3 py-1.5 text-xs font-medium text-muted bg-white/5 rounded-lg hover:bg-primary/10 hover:text-primary-light transition-all"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
