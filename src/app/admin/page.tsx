
'use client';

import ClientCard from './components/client-card';
import ActivityTerminal from './components/activity-terminal';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Users, Activity, Wallet, Shield } from 'lucide-react';

const clients = [
  { id: 1, name: 'John Doe', petName: 'Buddy', policyType: 'Premium', mood: 'Happy' },
  { id: 2, name: 'Jane Smith', petName: 'Lucy', policyType: 'Standard', mood: 'Anxious' },
  { id: 3, name: 'Mike Johnson', petName: 'Rocky', policyType: 'Basic', mood: 'Content' },
  { id: 4, name: 'Sarah Williams', petName: 'Daisy', policyType: 'Premium', mood: 'Playful' },
  { id: 5, name: 'David Brown', petName: 'Max', policyType: 'Standard', mood: 'Calm' },
  { id: 6, name: 'Emily Jones', petName: 'Sadie', policyType: 'Premium', mood: 'Excited' },
];

const stats = [
  { label: 'Active Policies', value: '1,284', icon: Shield, color: 'text-blue-600' },
  { label: 'Total Walkers', value: '412', icon: Users, color: 'text-green-600' },
  { label: 'Scans/Hr', value: '89.4', icon: Activity, color: 'text-orange-600' },
  { label: 'Awaiting Payout', value: '$12,450', icon: Wallet, color: 'text-purple-600' },
];

export default function Dashboard() {
  return (
      <div className="space-y-8">
        {/* Top Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-none shadow-md bg-white">
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  <p className="text-xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column: Feed & Logs */}
          <div className="lg:col-span-2 space-y-8">
            <ActivityTerminal />
            
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold font-headline">Recent User Activity</h2>
                    <span className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">LIVE</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {clients.map(client => (
                    <ClientCard key={client.id} client={client} />
                  ))}
                </div>
            </div>
          </div>

          {/* Right Column: Alerts & Quick Actions */}
          <div className="space-y-6">
            <Card className="border-accent/20 bg-accent/5">
                <CardHeader>
                    <CardTitle className="text-sm font-bold font-headline uppercase tracking-widest text-accent">Priority Alerts</CardTitle>
                    <CardDescription className="text-xs">Attention required for these items.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-3 bg-white rounded-lg border border-accent/20 shadow-sm">
                        <p className="text-xs font-bold text-slate-800">Pending Claim: CLM-092</p>
                        <p className="text-[10px] text-muted-foreground mt-1">High-value reimbursement requested for 'Rocky'.</p>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-accent/20 shadow-sm">
                        <p className="text-xs font-bold text-slate-800">Device Offline: SL-102</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Hardware communication lost in Sector 4.</p>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-bold font-headline uppercase tracking-widest">Admin Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-2">
                    <button className="p-2 text-[10px] font-bold bg-muted hover:bg-primary/10 hover:text-primary transition rounded-md border">Approve All Scans</button>
                    <button className="p-2 text-[10px] font-bold bg-muted hover:bg-primary/10 hover:text-primary transition rounded-md border">Broadcast Alert</button>
                    <button className="p-2 text-[10px] font-bold bg-muted hover:bg-primary/10 hover:text-primary transition rounded-md border">Export Logs</button>
                    <button className="p-2 text-[10px] font-bold bg-muted hover:bg-primary/10 hover:text-primary transition rounded-md border">Sync EVURO Chain</button>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
  );
}
