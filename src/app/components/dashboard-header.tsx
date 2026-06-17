'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import { Logo } from "./logo";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between p-4 border-b bg-card">
      <Link href="/" className="flex items-center gap-3 group">
        <Logo variant="circular" width={80} height={40} />
        <div className="flex flex-col">
            <span className="font-headline font-bold text-lg tracking-tight text-primary leading-none">InsureChime</span>
            <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest leading-none mt-1">Maximus Seneca, CEO</span>
        </div>
      </Link>
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User Avatar" data-ai-hint="person face" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}