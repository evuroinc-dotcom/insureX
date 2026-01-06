
import { Home, ShieldCheck, Users, Settings, ImageIcon, Megaphone, MapPin, Building, ScanLine, FlaskConical, Github } from 'lucide-react';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import DashboardHeader from './components/admin-header';
import { Footer } from '@/app/components/footer';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-screen">
        <DashboardHeader />
        <div className="flex flex-1">
          <Sidebar collapsible="icon" className="hidden md:flex">
            <SidebarContent>
              <SidebarHeader>
                <h2 className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Admin Menu</h2>
                <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
              </SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Live Activity">
                    <Link href="/admin">
                      <MapPin />
                      <span>Live Activity</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Walker Profiles">
                    <Link href="/admin/users">
                      <Building />
                      <span>Walker Profiles</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Safety API">
                    <Link href="/admin/claims">
                      <ShieldCheck />
                      <span>Safety API</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Scooperleash">
                    <Link href="/admin/scooperleash">
                      <ScanLine />
                      <span>Scooperleash</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Research">
                    <Link href="/admin/research">
                      <FlaskConical />
                      <span>Research</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Public Feed">
                    <Link href="/admin">
                      <Megaphone />
                      <span>Public Feed</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="User Directory">
                    <Link href="/admin/users">
                      <Users />
                      <span>User Directory</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Branding">
                    <Link href="/admin/branding">
                      <ImageIcon />
                      <span>Branding</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Admin Settings">
                    <Link href="/admin">
                      <Settings />
                      <span>Admin Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="GitHub Repository">
                    <a href="https://github.com/scooperleashusa/Insurechime--app" target="_blank" rel="noopener noreferrer">
                      <Github />
                      <span>GitHub</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                 <SidebarTrigger />
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <main className="flex-1 p-4 sm:p-6 md:p-8 bg-muted/30">{children}</main>
          </SidebarInset>
        </div>
        <Footer />
      </div>
    </SidebarProvider>
  );
}
