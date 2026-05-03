import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Shield, 
  ChevronRight 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { name: 'Posts', icon: FileText, path: '/admin/posts' },
    { name: 'Media', icon: ImageIcon, path: '/admin/media' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-black">
      <aside className="w-64 border-r border-white/5 bg-surface p-6">
        <div className="mb-10 flex items-center gap-2 px-2">
          <Shield className="h-5 w-5 text-brand" />
          <span className="mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">Admin Console</span>
        </div>
        
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 transition-all group",
                  isActive 
                    ? "bg-brand/10 text-brand" 
                    : "text-muted hover:bg-white/5 hover:text-white"
                )
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4" />
                <span className="mono text-[10px] font-bold uppercase tracking-widest">{item.name}</span>
              </div>
              <ChevronRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-40" />
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/5 pt-6 absolute bottom-6 w-52">
          <button 
            onClick={() => navigate('/')}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-muted transition-all hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut className="h-4 w-4" />
            <span className="mono text-[10px] font-bold uppercase tracking-widest">Terminate Session</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
