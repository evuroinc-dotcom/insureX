
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dog } from "lucide-react";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function DashboardHeader() {
  const [dogName, setDogName] = useState<string | null>(null);

  useEffect(() => {
    setDogName(localStorage.getItem('dogName'));
  }, []);

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="p-2 bg-primary rounded-lg">
          <Dog className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
            EVUROPET INSURANCE COVERAGE
          </h1>
          {dogName && (
             <p className="text-sm text-muted-foreground -mt-1">{dogName}'s Dashboard</p>
          )}
        </div>
      </Link>
      <Avatar>
        <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User Avatar" data-ai-hint="person face" />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
    </header>
  );
}
