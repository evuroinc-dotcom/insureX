
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Building, ShieldCheck, Megaphone, Users, Mail, Settings } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: MapPin,
    title: 'Live Activity Feed',
    description: 'Monitor ongoing walks and safety alerts in real-time.',
    href: '/admin',
  },
  {
    icon: Building,
    title: 'Walker Profiles',
    description: 'Review and manage your dog walkers.',
    href: '/admin/users',
  },
  {
    icon: ShieldCheck,
    title: 'Safety API Status',
    description: 'Check the hardware API status and emergency protocol.',
    href: '/admin/claims',
  },
  {
    icon: Megaphone,
    title: 'Public Feed Control',
    description: 'Manage public tips, promotions, and safety notices.',
    href: '/admin',
  },
  {
    icon: Users,
    title: 'User Directory',
    description: 'View and manage walkers, residents, and admins.',
    href: '/admin/users',
  },
  {
    icon: Mail,
    title: 'Email Branding',
    description: 'Customize email campaigns and alerts.',
    href: '/admin',
  },
  {
    icon: Settings,
    title: 'Admin Settings',
    description: 'Manage roles, credentials, and platform settings.',
    href: '/admin',
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="bg-card hover:border-primary/50 transition-all group">
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
               <div className="p-3 rounded-lg bg-primary/10">
                 <feature.icon className="h-6 w-6 text-primary" />
               </div>
               <CardTitle className="font-bold text-lg text-card-foreground">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-sm text-muted-foreground pr-8">{feature.description}</p>
              <Button asChild variant="ghost" size="icon" className="absolute right-2 bottom-0 text-muted-foreground group-hover:text-primary transition-colors">
                  <Link href={feature.href}>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}