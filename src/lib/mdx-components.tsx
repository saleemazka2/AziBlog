import Image from 'next/image';
import React from 'react';

export const MDXComponents = {
  h1: ({ children }: { children: React.ReactNode }) => (
    <h1 className="text-3xl md:text-4xl font-extrabold mb-6 mt-10 text-gray-900 dark:text-white tracking-tight leading-tight">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-2xl md:text-3xl font-bold mb-4 mt-8 text-gray-900 dark:text-white tracking-tight border-b border-gray-100 dark:border-gray-800 pb-2">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-xl md:text-2xl font-bold mb-3 mt-6 text-gray-900 dark:text-white tracking-tight">
      {children}
    </h3>
  ),
  h4: ({ children }: { children: React.ReactNode }) => (
    <h4 className="text-lg font-bold mb-2 mt-5 text-gray-800 dark:text-gray-200">
      {children}
    </h4>
  ),
  p: ({ children }: { children: React.ReactNode }) => (
    <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-[17px]">
      {children}
    </p>
  ),
  ul: ({ children }: { children: React.ReactNode }) => (
    <ul className="list-none mb-5 space-y-2 text-gray-700 dark:text-gray-300">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: React.ReactNode }) => (
    <ol className="list-decimal list-inside mb-5 space-y-2 text-gray-700 dark:text-gray-300">
      {children}
    </ol>
  ),
  li: ({ children }: { children: React.ReactNode }) => (
    <li className="flex gap-2 items-start text-gray-700 dark:text-gray-300">
      <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"></span>
      <span>{children}</span>
    </li>
  ),
  blockquote: ({ children }: { children: React.ReactNode }) => (
    <blockquote className="border-l-4 border-indigo-500 pl-5 pr-4 py-3 my-6 bg-indigo-50/60 dark:bg-indigo-900/15 rounded-r-xl italic text-gray-700 dark:text-gray-300">
      {children}
    </blockquote>
  ),
  code: ({ children, className }: { children: React.ReactNode; className?: string }) => {
    // Inline code (no className means no language tag)
    if (!className) {
      return (
        <code className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded text-[0.875em] font-mono border border-indigo-100 dark:border-indigo-800/30">
          {children}
        </code>
      );
    }
    return (
      <code className={`${className} font-mono text-sm`}>
        {children}
      </code>
    );
  },
  pre: ({ children }: { children: React.ReactNode }) => (
    <div className="relative my-6 group">
      <pre className="bg-gray-950 text-gray-100 p-5 rounded-2xl overflow-x-auto border border-gray-800/80 shadow-xl shadow-black/20 font-mono text-sm leading-relaxed">
        {children}
      </pre>
    </div>
  ),
  img: ({ src, alt }: { src: string; alt: string }) => (
    <div className="my-8 relative w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl shadow-black/10">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 100vw"
      />
    </div>
  ),
  a: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline underline-offset-2 decoration-indigo-400/50"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  ),
  strong: ({ children }: { children: React.ReactNode }) => (
    <strong className="font-bold text-gray-900 dark:text-white">{children}</strong>
  ),
  hr: () => (
    <hr className="my-8 border-gray-100 dark:border-gray-800" />
  ),
  // Table with horizontal scroll wrapper for mobile
  table: ({ children }: { children: React.ReactNode }) => (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
      <table className="w-full border-collapse min-w-[400px]">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: { children: React.ReactNode }) => (
    <thead className="bg-gray-50 dark:bg-gray-800/80">{children}</thead>
  ),
  tbody: ({ children }: { children: React.ReactNode }) => (
    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">{children}</tbody>
  ),
  tr: ({ children }: { children: React.ReactNode }) => (
    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">{children}</tr>
  ),
  th: ({ children }: { children: React.ReactNode }) => (
    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
      {children}
    </th>
  ),
  td: ({ children }: { children: React.ReactNode }) => (
    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
      {children}
    </td>
  ),
};

