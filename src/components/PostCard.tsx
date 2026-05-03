import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Image as ImageIcon, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatDate } from '@/src/lib/utils';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    type: 'article' | 'photo' | 'video';
    image?: string;
    category: string;
    createdAt: string;
  };
}

export default function PostCard({ post }: PostCardProps) {
  const Icon = post.type === 'video' ? Play : post.type === 'photo' ? ImageIcon : FileText;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group relative flex flex-col border border-white/10 bg-black transition-colors hover:bg-white/5"
    >
      <Link to={`/post/${post.id}`} className="flex h-full flex-col">
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 relative">
          {post.image ? (
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/5">
              <Icon className="h-10 w-10 text-white/10" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className="bg-red-700 text-white text-[9px] font-black px-2 py-0.5 uppercase tracking-tighter">
              {post.category}
            </span>
          </div>
          {post.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/60 backdrop-blur-md border border-white/20 p-4 transition-transform group-hover:scale-110">
                <Play className="h-6 w-6 text-white fill-white" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon className="h-3 w-3 text-white/40" />
              <span className="mono-all text-[9px] font-bold text-white/40">
                {post.type}
              </span>
            </div>
            <span className="mono-all text-[9px] font-bold text-white/40">
              {formatDate(post.createdAt)}
            </span>
          </div>
          
          <h3 className="display-heavy mb-4 text-2xl group-hover:text-white transition-colors line-clamp-3">
            {post.title}
          </h3>
          
          <p className="editorial-italic mb-8 text-sm text-white/60 line-clamp-3 leading-tight">
            "{post.excerpt}"
          </p>
          
          <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/10">
            <span className="mono-all text-[9px] font-black text-white/40 group-hover:text-white transition-colors">
              Access Dossier
            </span>
            <ArrowRight className="h-3 w-3 text-white/20 group-hover:text-white transition-all group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
