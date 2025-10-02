import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminClaimsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Claim Management</CardTitle>
        <CardDescription>Review, approve, or deny pending claims.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-center py-16">Claim management interface will be here.</p>
      </CardContent>
    </Card>
  );
}
