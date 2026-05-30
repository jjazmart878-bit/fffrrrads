import { motion } from 'framer-motion';
import { Clock, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn, formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string;
    author: string;
    tags: string[];
    readTime: number;
    publishedAt: string;
    category?: string;
  };
  featured?: boolean;
  index?: number;
}

export default function BlogCard({ post, featured = false, index = 0 }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="group"
    >
      <Link
        to={`/blog/${post.slug}`}
        className={cn(
          'block relative rounded-2xl overflow-hidden transition-all duration-500',
          'bg-card border border-border/50',
          'hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1',
          featured ? 'lg:flex' : ''
        )}
      >
        <div className={cn('relative overflow-hidden', featured ? 'lg:w-1/2' : '')}>
          <div className={cn('relative overflow-hidden', featured ? 'aspect-video' : 'aspect-[16/9]')}>
            <img
              src={post.coverImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          {post.category && (
            <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-primary to-accent rounded-full shadow-lg backdrop-blur-sm">
              {post.category}
            </span>
          )}
        </div>

        <div className={cn('p-5 space-y-3', featured ? 'lg:w-1/2 lg:self-center' : '')}>
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime} min read
            </span>
          </div>

          <h3 className={cn(
            'font-bold text-white leading-snug group-hover:text-primary-light transition-colors',
            featured ? 'text-xl lg:text-2xl' : 'text-base'
          )}>
            {post.title}
          </h3>

          <p className="text-sm text-muted leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            {post.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-medium text-primary-light bg-primary/10 rounded-lg"
              >
                #{tag}
              </span>
            ))}
            <span className="flex items-center gap-1 text-xs font-medium text-primary-light group-hover:gap-2 transition-all ml-auto">
              Read More <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
