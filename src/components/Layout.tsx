import React from 'react';
import Navbar from './Navbar';
import LeakTicker from './LeakTicker';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-dark">
      <LeakTicker />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="display text-lg font-bold tracking-tight text-white">
                DARK WEB <span className="text-brand">LEAKS</span>
              </span>
            </div>
            <p className="mono text-[10px] uppercase tracking-widest text-muted">
              &copy; {new Date().getFullYear()} SECURED PLATFORM. NO LOGS KEPT.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
