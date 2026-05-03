import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';

export default function AdminPosts() {
  const posts = [
    { id: '1', title: 'Project Nebulas AI Strategy', status: 'Published', type: 'Article', date: '2026-05-01', views: '2.4k' },
    { id: '2', title: 'Deep-Sea Cable Nodes', status: 'Published', type: 'Photo', date: '2026-04-28', views: '1.8k' },
    { id: '3', title: 'The Vault 7 Legacy', status: 'Draft', type: 'Video', date: '2026-04-25', views: '0' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="display text-3xl font-bold text-white tracking-tight">Post Manager</h1>
          <p className="mono text-[10px] uppercase tracking-widest text-muted mt-1">Manage all leaked communications and evidence</p>
        </div>
        <Link 
          to="/admin/posts/new"
          className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 mono text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="h-3 w-3" />
          Create New Entry
        </Link>
      </header>

      <div className="flex flex-wrap gap-4 items-center justify-between rounded-xl border border-white/5 bg-surface p-4">
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted" />
            <input 
              type="text" 
              placeholder="Filter by title..."
              className="bg-black border border-white/10 rounded-lg pl-9 pr-4 py-2 mono text-[10px] uppercase tracking-widest text-white focus:outline-none focus:border-brand/50 w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg mono text-[10px] font-bold text-muted hover:text-white transition-colors">
            <Filter className="h-3 w-3" />
            Filter
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-surface overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted">Title</th>
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted">Status</th>
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted">Type</th>
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted">Views</th>
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted">Date</th>
              <th className="px-6 py-4 mono text-[10px] font-bold uppercase tracking-widest text-muted text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="display text-sm font-bold text-white">{post.title}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`mono text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                    post.status === 'Published' ? 'bg-brand/10 text-brand' : 'bg-white/10 text-muted'
                  }`}>
                    {post.status}
                  </span>
                </td>
                <td className="px-6 py-4 mono text-[10px] text-muted uppercase">{post.type}</td>
                <td className="px-6 py-4 mono text-[10px] text-white font-bold">{post.views}</td>
                <td className="px-6 py-4 mono text-[10px] text-muted">{post.date}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-muted hover:text-brand transition-colors"><Eye className="h-4 w-4" /></button>
                    <button className="p-2 text-muted hover:text-brand transition-colors"><Edit className="h-4 w-4" /></button>
                    <button className="p-2 text-muted hover:text-red-500 transition-colors"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
