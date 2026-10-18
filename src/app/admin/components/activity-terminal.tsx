
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Terminal, Activity, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

type ActivityLog = {
  id: string;
  timestamp: string;
  type: 'SCAN' | 'WEB3' | 'SYSTEM' | 'ALERT';
  message: string;
  status: 'info' | 'success' | 'warning' | 'error';
};

const LOG_TYPES = {
  SCAN: { icon: Activity, color: 'text-blue-400' },
  WEB3: { icon: ShieldCheck, color: 'text-purple-400' },
  SYSTEM: { icon: Zap, color: 'text-yellow-400' },
  ALERT: { icon: Terminal, color: 'text-red-400' },
};

export default function ActivityTerminalComponent() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const addLog = () => {
    const types: ActivityLog['type'][] = ['SCAN', 'WEB3', 'SYSTEM', 'ALERT'];
    const selectedType = types[Math.floor(Math.random() * types.length)];
    
    const messages = {
      SCAN: `Biomarker scan received: Hydration Index ${ (Math.random() * 0.9).toFixed(2) } - SL-9900-X1`,
      WEB3: `Wallet reimbursement authorized: 0x${Math.random().toString(16).slice(2, 10)}... settled in USDC`,
      SYSTEM: `Firmware 1.2.4 handshake successful - Device Cluster Delta`,
      ALERT: `Anomalous waste pattern detected for Client #882 - Protocol 7 initiated`,
    };

    const newLog: ActivityLog = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString(),
      type: selectedType,
      message: messages[selectedType],
      status: selectedType === 'ALERT' ? 'warning' : 'info',
    };

    setLogs(prev => [...prev.slice(-19), newLog]);
  };

  useEffect(() => {
    const interval = setInterval(addLog, 2000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <Card className="bg-slate-950 border-slate-800 shadow-2xl overflow-hidden font-mono">
      <CardHeader className="border-b border-slate-800 bg-slate-900/50 py-3 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary animate-pulse" />
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400">
            ScooperInsight™ Live Activity Feed
          </CardTitle>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
      </CardHeader>
      <CardContent className="p-0 h-[400px] overflow-y-auto scrollbar-hide" ref={scrollRef}>
        <div className="p-4 space-y-2">
          {logs.length === 0 && (
            <p className="text-slate-600 text-xs italic">Initializing secure socket connection...</p>
          )}
          {logs.map((log) => {
            const Icon = LOG_TYPES[log.type].icon;
            return (
              <div key={log.id} className="flex gap-3 text-[10px] leading-relaxed group animate-in fade-in slide-in-from-bottom-1">
                <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                <span className={cn("font-bold shrink-0", LOG_TYPES[log.type].color)}>{log.type}</span>
                <span className="text-slate-300 flex-1">{log.message}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
      <div className="p-2 bg-slate-900/30 border-t border-slate-800/50 flex justify-between items-center px-4">
        <p className="text-[8px] text-slate-500 uppercase tracking-tighter">Connection: AES-256 Encrypted</p>
        <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-green-500 animate-ping" />
            <span className="text-[8px] text-green-500 font-bold">SYSTEM ONLINE</span>
        </div>
      </div>
    </Card>
  );
}
