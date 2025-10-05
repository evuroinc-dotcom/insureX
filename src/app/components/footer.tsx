import Link from 'next/link';
import { Logo } from './logo';

const footerLinks = [
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
  { href: '#', label: 'Contact Us' },
];

export function Footer() {
  return (
    <footer className="w-full bg-card/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
                <Logo className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold font-headline text-foreground">
                EVUROPET INSURANCE COVERAGE
              </h1>
              <p className="text-xs text-muted-foreground -mt-1">Also known as InsureChime Pets</p>
            </div>
          </div>
          <nav className="flex gap-4 sm:gap-6">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EvuroPet Insurance. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
