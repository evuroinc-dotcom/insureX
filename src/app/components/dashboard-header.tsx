'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import { Logo } from "./logo";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between p-4 border-b bg-card">
      <Link href="/" className="flex items-center gap-3 group">
        <Logo variant="circular" width={80} height={40} />
        <span className="font-headline font-bold text-lg tracking-tight text-primary">InsureChime</span>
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
