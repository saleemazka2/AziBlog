import { getAllPosts } from '@/lib/posts';
import { SearchAndFilter } from '@/components/SearchAndFilter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | AZIBLOG',
  description: 'Read our latest articles and insights',
};

export default function BlogPage() {
  const allPosts = getAllPosts();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="mb-12 border-b border-gray-100 dark:border-gray-800/60 pb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
          Blog Archive
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
          Explore our latest articles, guides, tutorials, and development insights.
        </p>
      </div>

      {allPosts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-darkCard/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
          <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2 2v3m2-3a2 2 0 012 2v3a2 2 0 01-2 2h-1" />
          </svg>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-semibold">No blog posts found yet.</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Check back soon for new content!</p>
        </div>
      ) : (
        <SearchAndFilter posts={allPosts} />
      )}
    </main>
  );
}
