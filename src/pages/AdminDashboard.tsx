import React from 'react';
import { 
  FileText, 
  Users, 
  Activity, 
  TrendingUp, 
  Plus, 
  MoreVertical 
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Leaks', value: '142', icon: FileText, trend: '+12%' },
    { label: 'Active Observers', value: '2.4k', icon: Users, trend: '+5%' },
    { label: 'System Health', value: '99.9%', icon: Activity, trend: 'Stable' },
    { label: 'Data Throughput', value: '1.2 GB/s', icon: TrendingUp, trend: '+0.4%' },
  ];

  return (
    <div className="space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="display text-3xl font-bold text-white tracking-tight">Console Overview</h1>
          <p className="mono text-[10px] uppercase tracking-widest text-muted mt-1">Status: System Operational • AES-256 Active</p>
        </div>
        <Link 
          to="/admin/posts/new"
          className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 mono text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="h-3 w-3" />
          Deploy New Leak
        </Link>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-white/5 bg-surface p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-lg bg-brand/10 p-2">
                <stat.icon className="h-5 w-5 text-brand" />
              </div>
              <span className="mono text-[10px] font-bold text-brand">{stat.trend}</span>
            </div>
            <div className="mono text-[10px] uppercase tracking-widest text-muted mb-1">{stat.label}</div>
            <div className="display text-2xl font-bold text-white">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/5 bg-surface p-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="display text-xl font-bold text-white tracking-tight">Recent Activity</h2>
            <button className="text-muted hover:text-white transition-colors">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-xl border border-white/5 bg-black/40 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5">
                  <FileText className="h-5 w-5 text-muted" />
                </div>
                <div className="flex-1">
                  <div className="display text-sm font-bold text-white">Project_Nebulas_V2.pdf deployed</div>
                  <div className="mono text-[10px] text-muted uppercase tracking-widest mt-0.5">Admin Cipher-0X • 2h ago</div>
                </div>
                <span className="mono text-[9px] font-bold uppercase tracking-widest text-brand bg-brand/10 px-2 py-1 rounded">Published</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/5 bg-surface p-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(0,242,255,0.05),transparent)] pointer-events-none" />
          <h2 className="display text-xl font-bold text-white tracking-tight mb-4">Encryption Status</h2>
          <p className="text-sm text-muted mb-8 max-w-sm">All outbound transmissions are being fragmented and routed through secondary onion nodes.</p>
          <div className="space-y-4">
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                className="h-full bg-brand shadow-[0_0_10px_rgba(0,242,255,0.5)]" 
              />
            </div>
            <div className="flex items-center justify-between mono text-[10px] uppercase tracking-widest text-brand">
              <span>Integrity: High</span>
              <span>85% Decrypted</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
