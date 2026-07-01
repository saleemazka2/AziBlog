import Link from 'next/link';
import { Post } from '@/lib/posts';
import Image from 'next/image';

interface RelatedPostsProps {
  posts: Post[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 pt-10 border-t border-gray-100 dark:border-gray-800/80">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
        Related Articles
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map(post => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group glass-card flex flex-col h-full"
          >
            {post.image && (
              <div className="relative h-40 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            )}
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="font-bold text-base mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                {post.title}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed flex-grow">
                {post.description}
              </p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50 dark:border-gray-800/50 text-[10px] text-gray-500 dark:text-gray-400">
                <span className="font-medium">{post.author}</span>
                <time>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
