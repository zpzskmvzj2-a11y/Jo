import React from 'react';
import { Save, Globe, Palette, Shield, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminSettings() {
  return (
    <div className="max-w-4xl space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="display text-3xl font-bold text-white tracking-tight">System Core</h1>
          <p className="mono text-[10px] uppercase tracking-widest text-muted mt-1">Configure global platform parameters</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 mono text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 active:scale-95">
          <Save className="h-3 w-3" />
          Synchronize Changes
        </button>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/5 bg-surface p-8 space-y-8">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Globe className="h-4 w-4 text-brand" />
            <h2 className="display text-lg font-bold text-white">Identity & SEO</h2>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Platform Name</label>
              <input 
                type="text" 
                defaultValue="DARK WEB LEAKS"
                className="w-full bg-black border border-white/10 p-3 rounded-lg text-white font-bold focus:outline-none focus:border-brand/40"
              />
            </div>

            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Global SEO Description</label>
              <textarea 
                rows={3}
                defaultValue="A secure platform for investigative journalism, leaked media, and deep web analysis."
                className="w-full bg-black border border-white/10 p-3 rounded-lg text-sm text-white focus:outline-none focus:border-brand/40"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/5 bg-surface p-8 space-y-8">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Palette className="h-4 w-4 text-brand" />
            <h2 className="display text-lg font-bold text-white">Interface Aura</h2>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Accent Color (HEX)</label>
              <div className="flex gap-4 items-center">
                <input 
                  type="text" 
                  defaultValue="#00F2FF"
                  className="flex-1 bg-black border border-white/10 p-3 rounded-lg text-white mono focus:outline-none focus:border-brand/40"
                />
                <div className="h-10 w-10 rounded-lg bg-brand border border-white/10" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold">Base Frequency (Theme)</label>
              <div className="grid grid-cols-2 gap-4">
                <button className="rounded-lg border border-brand/50 bg-brand/10 p-3 mono text-[9px] font-bold uppercase text-brand">Vantablack (Default)</button>
                <button className="rounded-lg border border-white/10 bg-black/40 p-3 mono text-[9px] font-bold uppercase text-muted hover:text-white transition-colors">Obsidian Blue</button>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/5 bg-surface p-8 space-y-8 lg:col-span-2">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Shield className="h-4 w-4 text-brand" />
            <h2 className="display text-lg font-bold text-white">Advanced Security & Social</h2>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
               <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <div>
                    <div className="mono text-[10px] font-bold text-white uppercase">Enable Onion Mirror</div>
                    <div className="text-[10px] text-muted uppercase mt-0.5">Route traffic through .onion addresses</div>
                  </div>
                  <div className="h-5 w-10 bg-brand rounded-full relative">
                    <div className="absolute right-1 top-1 h-3 w-3 bg-black rounded-full" />
                  </div>
               </div>
               <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <div>
                    <div className="mono text-[10px] font-bold text-white uppercase">Self-Destruct (No Logs)</div>
                    <div className="text-[10px] text-muted uppercase mt-0.5">Wipe session data after 24h of inactivity</div>
                  </div>
                  <div className="h-5 w-10 bg-brand rounded-full relative">
                    <div className="absolute right-1 top-1 h-3 w-3 bg-black rounded-full" />
                  </div>
               </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="mono text-[10px] uppercase tracking-widest text-muted font-bold flex items-center gap-2">
                  <Share2 className="h-3 w-3" /> External Communications (Social)
                </label>
                <div className="space-y-2">
                  <input type="text" placeholder="Telegram URL" className="w-full bg-black border border-white/10 p-2 rounded text-xs text-white" />
                  <input type="text" placeholder="Twitter (X) URL" className="w-full bg-black border border-white/10 p-2 rounded text-xs text-white" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
