'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import { Logo } from "@/app/components/logo";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary to-pink-700 text-primary-foreground">
      <div className="flex items-center gap-2 sm:gap-4">
        <SidebarTrigger className="md:hidden" />
        <Link href="/admin" className="flex items-center gap-2 sm:gap-3 group">
            <div className="p-1.5 bg-primary-foreground/20 rounded-lg">
                <Logo className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-md sm:text-xl font-bold font-headline text-primary-foreground">
                InsureChime
            </h1>
        </Link>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <h2 className="text-sm sm:text-lg font-semibold hidden sm:block text-primary-foreground">Admin Dashboard</h2>
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/admin/40/40" alt="Admin Avatar" data-ai-hint="person face" />
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
