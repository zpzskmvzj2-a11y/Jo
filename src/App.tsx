import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import AdminDashboard from './pages/AdminDashboard';
import AdminPosts from './pages/AdminPosts';
import AdminCreatePost from './pages/AdminCreatePost';
import AdminSettings from './pages/AdminSettings';
import AdminLayout from './components/AdminLayout';
import Articles from './pages/Articles';
import Media from './pages/Media';

const Admin = () => {
  const navigate = useNavigate();
  return (
    <div className="py-20 text-center max-w-md mx-auto">
      <div className="rounded-2xl border border-white/5 bg-surface p-8">
        <h2 className="display text-2xl font-bold text-white mb-6 uppercase tracking-tight">Admin Terminal</h2>
        <div className="space-y-4">
          <input 
            type="password" 
            placeholder="Access Key" 
            defaultValue="DEMO-SECURE-KEY"
            className="w-full bg-black border border-white/10 p-3 rounded-lg text-white mono text-xs uppercase"
          />
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="w-full bg-brand p-3 rounded-lg text-black mono text-xs font-bold uppercase tracking-widest hover:bg-brand/90 transition-colors"
          >
            Initialize Session
          </button>
        </div>
        <p className="mt-6 text-[10px] mono text-muted uppercase tracking-[0.2em]">Contact SysAdmin for credentials</p>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/media" element={<Media />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/*" element={
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="posts" element={<AdminPosts />} />
                <Route path="posts/new" element={<AdminCreatePost />} />
                <Route path="media" element={<div>Media Manager Coming Soon...</div>} />
                <Route path="settings" element={<AdminSettings />} />
              </Routes>
            </AdminLayout>
          } />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}
