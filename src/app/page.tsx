import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { BlogCard } from '@/components/BlogCard';
import { SubscribeSection } from '@/components/SubscribeSection';

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <main className="relative overflow-hidden min-h-screen">
      {/* Background Gradients & Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark pointer-events-none"></div>
      
      {/* Glowing Circles */}
      <div className="glow-circle w-[500px] h-[500px] -left-20 top-20 bg-indigo-500/10 dark:bg-indigo-500/5"></div>
      <div className="glow-circle w-[400px] h-[400px] -right-20 top-80 bg-fuchsia-500/10 dark:bg-fuchsia-500/5"></div>
      <div className="glow-circle w-[600px] h-[600px] left-1/3 bottom-10 bg-violet-500/10 dark:bg-violet-500/5"></div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Tagline Badge */}
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-6 border border-indigo-100/50 dark:border-indigo-800/30">
            ✨ Next.js 14 & MDX Driven Blog Platform
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
              AZIBLOG
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover a fast, fully responsive, and visually stunning developer blog template. Explore tech tutorials, web standards, and developer tips.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/blog"
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all text-center"
            >
              Explore Articles
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all text-center"
            >
              GitHub Source
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-16 md:py-24 border-y border-gray-100 dark:border-gray-900/50 bg-gray-50/50 dark:bg-darkCard/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent mb-4">
              Core Platform Features
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
              Engineered with modern tools for optimal performance, responsiveness, and developer experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card p-8 flex flex-col justify-between hover:border-indigo-500/40 dark:hover:border-indigo-400/40">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-2xl mb-6 text-indigo-600 dark:text-indigo-400">
                  ⚡
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">Lightning Fast</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Built with Next.js 14 App Router and optimized with Server Component architecture for high speeds.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 flex flex-col justify-between hover:border-indigo-500/40 dark:hover:border-indigo-400/40">
              <div>
                <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center text-2xl mb-6 text-violet-600 dark:text-violet-400">
                  📱
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">Responsive Design</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Flawlessly optimized layouts designed to adapt beautifully on mobile phones, tablets, and wide monitors.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 flex flex-col justify-between hover:border-indigo-500/40 dark:hover:border-indigo-400/40">
              <div>
                <div className="w-12 h-12 rounded-xl bg-fuchsia-50 dark:bg-fuchsia-950/40 flex items-center justify-center text-2xl mb-6 text-fuchsia-600 dark:text-fuchsia-400">
                  ✍️
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">MDX Support</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Allows embedding React components directly inside markdown files, giving you total freedom over your post content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                Recent Articles
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                Stay updated with the latest tutorials and developer stories.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              View all posts &rarr;
            </Link>
          </div>

          {recentPosts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 dark:bg-darkCard/30 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">No blog posts yet</p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">Start by creating your first post in content/posts/</p>
              <Link
                href="/blog"
                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
              >
                View Blog Archive →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Newsletter Section */}
      <section className="relative py-16 md:py-24 bg-gray-50/30 dark:bg-darkBg/10 border-t border-gray-100 dark:border-gray-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SubscribeSection />
        </div>
      </section>
    </main>
  );
}
