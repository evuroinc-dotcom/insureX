
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminClaimsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold text-2xl">Safety API Status</CardTitle>
        <CardDescription>Check the hardware API status and emergency protocol.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-center py-16">Safety API status and controls will be here.</p>
      </CardContent>
    </Card>
  );
}
