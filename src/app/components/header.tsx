import Link from 'next/link';
import { Logo } from './logo';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="w-full bg-transparent p-4 absolute top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
         <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-primary rounded-lg">
                <Logo className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
                InsureChime Pets
            </h1>
        </Link>
        <nav className="flex items-center gap-4">
            <Button asChild variant="ghost">
                <Link href="/coverage">Coverage</Link>
            </Button>
            <Button asChild>
                <Link href="/dashboard">Login</Link>
            </Button>
        </nav>
      </div>
    </header>
  );
}
