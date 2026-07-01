const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const RSS = require('rss');

const siteUrl = process.env.SITE_URL || 'http://localhost:3000';
const siteTitle = 'AZIBLOG';
const siteDescription = 'A modern, responsive MDX-based blog system built with Next.js';

function getPosts() {
  const postsDir = path.join(process.cwd(), 'content', 'posts');
  if (!fs.existsSync(postsDir)) return [];
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.mdx'));
  const posts = files.map(file => {
    const fullPath = path.join(postsDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(raw);
    const slug = file.replace(/\.mdx?$/, '');
    return {
      ...data,
      slug,
    };
  });
  return posts
    .filter(p => p && p.title)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function generate() {
  const feed = new RSS({
    title: siteTitle,
    description: siteDescription,
    feed_url: `${siteUrl}/rss.xml`,
    site_url: siteUrl,
    language: 'en',
  });

  const posts = getPosts();
  posts.forEach(post => {
    feed.item({
      title: post.title,
      description: post.description || '',
      url: `${siteUrl}/blog/${post.slug}`,
      guid: `${siteUrl}/blog/${post.slug}`,
      date: post.date,
      author: post.author || '',
    });
  });

  const out = feed.xml({ indent: true });
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);
  fs.writeFileSync(path.join(publicDir, 'rss.xml'), out);
  console.log('Generated public/rss.xml');
}

generate();
