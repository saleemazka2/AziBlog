import Link from 'next/link';
import { PostMetadata } from '@/lib/posts';
import Image from 'next/image';

interface BlogCardProps {
  post: PostMetadata;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group glass-card flex flex-col h-full">
      {post.image && (
        <Link href={`/blog/${post.slug}`} className="relative h-48 w-full overflow-hidden block">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent"></div>
        </Link>
      )}
      <div className="p-6 flex flex-col flex-grow">
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] uppercase font-bold tracking-wider bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <h2 className="text-xl font-bold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">
          {post.description}
        </p>
        
        {/* Metadata Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800/80 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 dark:text-gray-300">{post.author}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </time>
            {post.readingTime && (
              <>
                <span className="text-gray-300 dark:text-gray-700">•</span>
                <span className="font-medium text-indigo-600/80 dark:text-indigo-400/80">{post.readingTime}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
