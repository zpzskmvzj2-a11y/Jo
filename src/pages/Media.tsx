import React from 'react';
import PostCard from '../components/PostCard';

const MOCK_MEDIA = [
  {
    id: 'leak-2',
    title: 'Deep-Sea Cable Intercept Nodes Exposed',
    excerpt: 'Photography from clandestine underwater drone reveals signal interception hardware installed on trans-atlantic communication cables.',
    type: 'photo' as const,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    category: 'CYBERWARFARE',
    createdAt: '2026-04-28T14:30:00Z',
  },
  {
    id: 'leak-3',
    title: 'The Vault 7 Legacy: Digital Sovereignty in Peril',
    excerpt: 'New evidence suggests the continued use of kernel-level vulnerabilities by state actors to bypass modern encryption standards.',
    type: 'video' as const,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
    category: 'GEOPOLITICS',
    createdAt: '2026-04-25T09:15:00Z',
  }
];

export default function MediaPage() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="display text-4xl font-bold text-white mb-2">Media Library</h1>
        <p className="mono text-xs uppercase tracking-widest text-muted">Visual evidence and encrypted transmissions</p>
      </header>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_MEDIA.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
