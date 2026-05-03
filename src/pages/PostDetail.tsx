import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Share2, ShieldQuestion } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { formatDate } from '@/src/lib/utils';

// This would normally come from Firebase
const MOCK_POSTS = {
  'leak-1': {
    title: 'Project Nebulas: Advanced AI Surveillance Strategy Leaked',
    content: `
# Decrypted Intelligence Report
## Operation: NEBULAS
## Status: CLASSIFIED

Internal documents recovered from a major defense contractor's secure server reveal a roadmap for global biological and digital identity tracking. 

### Key Findings:
- Implementation of "Smart Dust" sensors for urban tracking.
- Satellite-based DNA sequence identification nodes.
- Full integration with sovereign digital currencies.

The report suggests that by 2027, the ability to remain "digitally invisible" will be technically impossible in tier-1 economic zones.

> "The goal is total observability. We aren't just watching what they do; we are watching who they are becoming." - *Chief Architect, redacted*

### Technical Specifications
The system utilizes a 12-bit encryption layer for secondary nodes, which has now been compromised. Our team is currently working on decrypting the tier-1 master keys.
    `,
    type: 'article',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    category: 'INTELLIGENCE',
    createdAt: '2026-05-01T10:00:00Z',
    author: 'Cipher-0X'
  }
};

export default function PostDetail() {
  const { id } = useParams();
  const post = MOCK_POSTS[id as keyof typeof MOCK_POSTS];

  if (!post) {
    return (
      <div className="py-20 text-center">
        <ShieldQuestion className="mx-auto h-16 w-16 text-brand mb-6 opacity-20" />
        <h2 className="display text-2xl font-bold text-white mb-2">Record Not Found</h2>
        <p className="text-muted mb-8">This data may have been scrubbed or relocated.</p>
        <Link to="/" className="mono text-xs font-bold text-brand uppercase hover:underline">Return to Terminal</Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <Link to="/" className="inline-flex items-center gap-2 mono text-[10px] font-bold uppercase tracking-widest text-muted hover:text-brand transition-colors mb-12">
        <ArrowLeft className="h-3 w-3" />
        Back to Terminal
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="mono bg-brand px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-black">
            {post.category}
          </span>
          <div className="h-px flex-1 bg-white/5" />
        </div>
        <h1 className="display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap gap-6 items-center mono text-[10px] text-muted uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 text-brand" />
            {formatDate(post.createdAt)}
          </div>
          <div className="flex items-center gap-2">
            <User className="h-3 w-3 text-brand" />
            {post.author}
          </div>
          <button className="flex items-center gap-2 hover:text-brand transition-colors">
            <Share2 className="h-3 w-3" />
            Encrypted Share
          </button>
        </div>
      </div>

      <div className="aspect-video w-full rounded-2xl overflow-hidden mb-12 border border-white/5 bg-black/40">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-invert max-w-none prose-brand border-l-2 border-brand/20 pl-8 md:pl-12">
        <div className="markdown-body">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </div>
    </motion.div>
  );
}
