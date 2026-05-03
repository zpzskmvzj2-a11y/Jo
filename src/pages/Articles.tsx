import React from 'react';
import PostCard from '../components/PostCard';
import { motion } from 'motion/react';

const MOCK_ARTICLES = [
  {
    id: 'leak-1',
    title: 'Project Nebulas: Advanced AI Surveillance Strategy Leaked',
    excerpt: 'Internal documents from a leading defense contractor outline a global biological and digital identity tracking initiative set for 2027.',
    type: 'article' as const,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    category: 'INTELLIGENCE',
    createdAt: '2026-05-01T10:00:00Z',
  },
  {
    id: 'leak-4',
    title: 'Corporate Tax Evasion: The Glacier Files',
    excerpt: 'Bank records reveal a 12-year scheme involving offshore entities and shell corporations to hide billions in revenue.',
    type: 'article' as const,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop',
    category: 'CORPORATE',
    createdAt: '2026-04-20T08:00:00Z',
  }
];

export default function ArticlesPage() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="display text-4xl font-bold text-white mb-2">Article Archive</h1>
        <p className="mono text-xs uppercase tracking-widest text-muted">Deep analysis and investigative reporting</p>
      </header>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_ARTICLES.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
