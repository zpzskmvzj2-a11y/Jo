import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function LeakTicker() {
  const leaks = [
    "CLASSIFIED: PROJECT NEBULAS FILES DECRYPTED",
    "CORPORATE ESPIONAGE: TECH GIANT BAZAAR LOGS EXPOSED",
    "WHISTLEBLOWER: GOVERNMENT SURVEILLANCE DIRECTIVE 7",
    "DATA BREACH: CRYPTO EXCHANGE 'VOID' ACCOUNT LISTS",
    "INTEL: NEW DARKNET MARKET 'ONYX' OPERATOR IDENTIFIED",
  ];

  return (
    <div className="flex h-10 w-full items-center border-b border-white/5 bg-brand/5 overflow-hidden">
      <div className="flex items-center gap-2 bg-brand px-4 h-full z-10 shrink-0">
        <AlertCircle className="h-4 w-4 text-black" />
        <span className="mono text-[10px] font-bold uppercase tracking-widest text-black">
          Breaking Leaks
        </span>
      </div>
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center whitespace-nowrap animate-ticker">
          {[...leaks, ...leaks].map((leak, i) => (
            <span key={i} className="mono text-[10px] font-medium uppercase tracking-widest text-brand px-12 opacity-80">
              {leak}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
