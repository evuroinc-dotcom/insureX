
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminScooperleashPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold text-2xl">Scooperleash Device Management</CardTitle>
        <CardDescription>Monitor device status, view incoming data, and manage hardware.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-center py-16">Scooperleash hardware management interface will be here.</p>
      </CardContent>
    </Card>
  );
}
