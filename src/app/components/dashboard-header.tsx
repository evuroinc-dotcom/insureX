import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from 'next/link';
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="p-2 bg-primary rounded-lg">
          <Logo className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
          EVUROPET INSURANCE COVERAGE
        </h1>
      </Link>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin">
            <Shield className="w-4 h-4 mr-2" />
            Admin Panel
          </Link>
        </Button>
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User Avatar" data-ai-hint="person face" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
