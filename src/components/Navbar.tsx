import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: 'Intelligence', path: '/' },
    { name: 'Archives', path: '/articles' },
    { name: 'Library', path: '/media' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black tracking-tighter uppercase italic text-white transition-opacity group-hover:opacity-80">
                Dark Web <span className="text-white/40">Leaks</span>
              </span>
            </NavLink>
            <div className="hidden md:flex items-baseline space-x-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'mono-all text-[10px] font-bold transition-colors hover:text-white',
                      isActive ? 'text-white' : 'text-white/40'
                    )
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-white/5 border border-white/10 px-3 py-1 rounded-full flex items-center gap-2 text-[9px] font-bold uppercase mono-all">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-white/60">System Online</span>
            </div>
            <NavLink
              to="/admin"
              className="bg-white text-black px-4 py-1.5 text-[10px] font-black uppercase tracking-tighter hover:bg-white/80 transition-colors"
            >
              Admin Access
            </NavLink>
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-white/50 hover:text-white"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0.95 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.95 }}
            className="md:hidden border-t border-white/10 bg-black origin-top"
          >
            <div className="space-y-1 px-2 pb-3 pt-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block px-3 py-3 mono-all text-[10px] font-bold',
                      isActive ? 'text-white bg-white/5' : 'text-white/40 hover:text-white'
                    )
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 mono-all text-[10px] font-bold text-white bg-white/10"
              >
                Admin Terminal
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
