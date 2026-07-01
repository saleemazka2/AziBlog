import type { Metadata } from 'next'
import Link from 'next/link'
import '../styles/globals.css'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'AZIBLOG - Your Blog Platform',
  description: 'A modern, responsive MDX-based blog system built with Next.js',
  robots: 'index, follow',
  openGraph: {
    title: 'AZIBLOG - Your Blog Platform',
    description: 'A modern, responsive MDX-based blog system built with Next.js',
    url: 'http://localhost:3000',
    siteName: 'AZIBLOG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AZIBLOG - Your Blog Platform',
    description: 'A modern, responsive MDX-based blog system built with Next.js',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var activeTheme = savedTheme || systemTheme;
                  if (activeTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-white text-gray-900 dark:bg-darkBg dark:text-gray-100 antialiased flex flex-col min-h-screen transition-colors duration-300">
        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">AZIBLOG</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A modern, responsive MDX-based blog system built with Next.js. Share your tech stories with the world.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                  <li><a href="/rss.xml" className="hover:text-white transition-colors">RSS</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">Technologies</h4>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li>Next.js 14 (App Router)</li>
                  <li>MDX Remote</li>
                  <li>Tailwind CSS</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} AZIBLOG. All rights reserved.</p>
              <p className="text-xs">
                Built with passion and Next.js.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

