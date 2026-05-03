import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Image as ImageIcon, Video, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminCreatePost() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl space-y-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/posts')}
            className="p-2 rounded-lg bg-white/5 text-muted hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="display text-3xl font-bold text-white tracking-tight">New Encryption</h1>
            <p className="mono text-[10px] uppercase tracking-widest text-muted mt-1">Status: Drafting Payload</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 mono text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white/10">
            <Eye className="h-3 w-3" />
            Preview
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 mono text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105">
            <Save className="h-3 w-3" />
            Deploy Leak
          </button>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-2xl border border-white/5 bg-surface p-8 space-y-6">
            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Leak Identity (Title)</label>
              <input 
                type="text" 
                placeholder="e.g. Project Nebulas V2"
                className="w-full bg-black border border-white/10 p-4 rounded-xl text-white font-bold placeholder:text-white/20 focus:outline-none focus:border-brand/40"
              />
            </div>

            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Evidence Summary (Excerpt)</label>
              <textarea 
                rows={3}
                placeholder="Briefly describe the significance of this leak..."
                className="w-full bg-black border border-white/10 p-4 rounded-xl text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-brand/40"
              />
            </div>

            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Encrypted Content (Markdown)</label>
              <textarea 
                rows={12}
                placeholder="# Detailed Findings..."
                className="w-full bg-black border border-white/10 p-4 rounded-xl text-white mono text-xs placeholder:text-white/20 focus:outline-none focus:border-brand/40"
              />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-white/5 bg-surface p-6 space-y-6">
            <div className="space-y-4">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Transmission Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'article', icon: FileText },
                  { id: 'photo', icon: ImageIcon },
                  { id: 'video', icon: Video },
                ].map((type) => (
                  <button 
                    key={type.id}
                    className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-black/40 p-3 text-muted hover:border-brand/40 hover:text-brand transition-all"
                  >
                    <type.icon className="h-4 w-4" />
                    <span className="mono text-[8px] uppercase tracking-tighter">{type.id}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Media Resource URL</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="https://..."
                  className="w-full bg-black border border-white/10 p-3 rounded-lg text-xs text-white focus:outline-none focus:border-brand/40"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Intelligence Category</label>
              <select className="w-full bg-black border border-white/10 p-3 rounded-lg text-xs text-white uppercase mono focus:outline-none focus:border-brand/40 appearance-none">
                <option>Intelligence</option>
                <option>Corporate</option>
                <option>Geopolitics</option>
                <option>Cyberwarfare</option>
              </select>
            </div>
          </section>

          <section className="rounded-2xl border border-white/5 bg-surface p-6 space-y-6">
            <div className="space-y-4">
              <h3 className="mono text-[10px] uppercase tracking-widest text-white font-bold opacity-40">SEO & Metadata</h3>
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Meta Title"
                  className="w-full bg-black border border-white/10 p-3 rounded-lg text-xs text-white focus:outline-none focus:border-brand/40"
                />
                <textarea 
                  placeholder="Meta Description"
                  className="w-full bg-black border border-white/10 p-3 rounded-lg text-xs text-white focus:outline-none focus:border-brand/40"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
