import React from 'react';
import PostCard from '../components/PostCard';
import { Link } from 'react-router-dom';
import { Shield, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_LEVELS = [
  {
    id: 'leak-1',
    title: 'Project Nebulas: Advanced AI Surveillance Strategy Leaked',
    excerpt: 'Internal documents from a leading defense contractor outline a global biological and digital identity tracking initiative set for 2027.',
    type: 'article' as const,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    category: 'CLASSIFIED',
    createdAt: '2026-05-01T10:00:00Z',
  },
  {
    id: 'leak-2',
    title: 'Deep-Sea Cable Intercept Nodes Exposed',
    excerpt: 'Photography from clandestine underwater drone reveals signal interception hardware installed on trans-atlantic communication cables.',
    type: 'photo' as const,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    category: 'CYERWARFARE',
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
  },
];

export default function Home() {
  const mainLeak = MOCK_LEVELS[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border-x border-white/10 min-h-screen">
      {/* Editorial Main Section */}
      <section className="col-span-1 md:col-span-7 border-r border-white/10 p-6 md:p-12 flex flex-col">
        <div className="mb-8 flex items-center gap-4">
          <span className="bg-red-700 text-white text-[10px] font-black px-2 py-0.5 uppercase tracking-tighter">
            Classified: High
          </span>
          <span className="mono-all text-[10px] text-white/30">ID: 0x921A-BB92</span>
        </div>

        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="display-heavy text-6xl md:text-8xl mb-12"
        >
          THE SHADOW<br/>PROTOCOL<br/><span className="text-white/20">BREACH</span>
        </motion.h1>

        <div className="relative aspect-video bg-white/5 border border-white/10 overflow-hidden mb-12 group">
          <img 
            src={mainLeak.image} 
            alt={mainLeak.title} 
            className="w-full h-full object-cover grayscale opacity-60 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-6 left-6 flex gap-4">
             <div className="bg-black/80 backdrop-blur-md px-4 py-2 border border-white/10">
                <p className="mono-all text-[8px] text-white/40">Format</p>
                <p className="mono-all text-[10px] font-black">4K RAW FOOTAGE</p>
             </div>
             <div className="bg-black/80 backdrop-blur-md px-4 py-2 border border-white/10">
                <p className="mono-all text-[8px] text-white/40">Size</p>
                <p className="mono-all text-[10px] font-black">14.2 GB</p>
             </div>
          </div>
        </div>

        <p className="editorial-italic text-2xl text-white/80 leading-7 max-w-lg mb-12">
          "Exclusive technical documentation revealing the core architecture of the centralized surveillance hub. Connection secured. Transmission verified."
        </p>

        <div className="mt-auto pt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div className="space-y-1">
            <p className="mono-all text-[9px] font-black text-white/30">Primary Researcher</p>
            <p className="display-heavy text-lg">Cipher-0X (VOID)</p>
          </div>
          <Link to={`/post/${mainLeak.id}`} className="border border-white/30 px-8 py-3 mono-all text-[11px] font-black transition-all hover:bg-white hover:text-black">
            Read Full Dossier
          </Link>
        </div>
      </section>

      {/* Side Content Section */}
      <section className="col-span-1 md:col-span-5 flex flex-col">
        <div className="p-6 md:p-12 border-b border-white/10 flex-1">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="mono-all text-[10px] font-black">Latest Transmissions</h2>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              <span className="mono-all text-[9px] text-white/40">Encryption Active</span>
            </div>
          </div>
          
          <div className="grid gap-12 sm:grid-cols-1">
            {MOCK_LEVELS.slice(1).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        <div className="p-6 md:p-12 bg-white/5 space-y-8">
          <h2 className="display-heavy text-xl">Exposure Metrics</h2>
          <div className="space-y-6">
            {[
              { label: 'Inbound traffic (24h)', value: '4.2M' },
              { label: 'Nodes responding', value: '182/190' },
            ].map((stat, i) => (
              <div key={i} className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="mono-all text-[9px] text-white/40 underline underline-offset-4">{stat.label}</span>
                <span className="display-heavy text-2xl">{stat.value}</span>
              </div>
            ))}
          </div>
          <div className="h-1 bg-white/10 w-full overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '66%' }}
               className="h-full bg-white" 
            />
          </div>
        </div>
      </section>
    </div>
  );
}
