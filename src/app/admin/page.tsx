import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, ShieldCheck, Users } from 'lucide-react';

const stats = [
  {
    title: "Total Revenue",
    value: "$12,450",
    change: "+12% from last month",
    icon: DollarSign,
  },
  {
    title: "Active Users",
    value: "342",
    change: "+5 new this month",
    icon: Users,
  },
  {
    title: "Pending Claims",
    value: "12",
    change: "3 awaiting review",
    icon: ShieldCheck,
  },
];


export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Administrator.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stats.map(stat => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Recent Claims</CardTitle>
                    <CardDescription>A list of the most recent claims submitted.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-8">Claim history will be displayed here.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>New Users</CardTitle>
                    <CardDescription>Recently registered users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-8">New user information will be displayed here.</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
