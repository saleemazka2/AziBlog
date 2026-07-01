import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const POSTS_DIRECTORY = path.join(process.cwd(), 'content/posts');

export interface PostMetadata {
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  image?: string;
  slug: string;
  readingTime?: string;
}

export interface Post extends PostMetadata {
  content: string;
}

export function getAllPostSlugs(): string[] {
  const fileNames = fs.readdirSync(POSTS_DIRECTORY);
  return fileNames
    .filter(fileName => fileName.endsWith('.mdx'))
    .map(fileName => fileName.replace(/\.mdx$/, ''));
}

export function getPostBySlug(slug: string): Post {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(POSTS_DIRECTORY, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  // Simple reading time estimation: ~200 words per minute
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = `${Math.max(1, Math.ceil(wordCount / wordsPerMinute))} min read`;

  return {
    slug: realSlug,
    content,
    title: data.title || '',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    author: data.author || 'Anonymous',
    tags: data.tags || [],
    image: data.image,
    readingTime,
  };
}

export function getAllPosts(): Post[] {
  const slugs = getAllPostSlugs();
  const posts = slugs
    .map(slug => getPostBySlug(slug))
    .sort((post1, post2) => new Date(post2.date).getTime() - new Date(post1.date).getTime());
  return posts;
}

export function getRelatedPosts(slug: string, limit: number = 3): Post[] {
  const allPosts = getAllPosts();
  const currentPost = allPosts.find(post => post.slug === slug);
  
  if (!currentPost) return [];

  const relatedPosts = allPosts
    .filter(post => post.slug !== slug)
    .filter(post => {
      const currentTags = currentPost.tags || [];
      const postTags = post.tags || [];
      return currentTags.some(tag => postTags.includes(tag));
    })
    .slice(0, limit);

  return relatedPosts;
}
