
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminUsersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold text-2xl">User Directory</CardTitle>
        <CardDescription>View and manage walkers, residents, and admins.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-center py-16">User management table will be here.</p>
      </CardContent>
    </Card>
  );
}
