
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TriangleAlert } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function AdminClaimsPage() {

  const handleCrashClick = () => {
    throw new Error('Test Crash: This is an intentional error for testing purposes.');
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-2xl">Safety API Status</CardTitle>
          <CardDescription>Check the hardware API status and emergency protocol.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-16">Safety API status and controls will be here.</p>
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="font-bold text-xl text-destructive flex items-center gap-2">
            <TriangleAlert />
            Developer Tools
          </CardTitle>
          <CardDescription>
            Use these tools to test application monitoring and error reporting.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-dashed border-destructive/50 p-4">
              <div>
                 <h3 className="font-semibold">Trigger Test Crash</h3>
                 <p className="text-sm text-muted-foreground">This will force a runtime exception to test error reporting.</p>
              </div>
              <Button variant="destructive" onClick={handleCrashClick}>
                Test Crash
              </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
