import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type ClaimStatusProps = {
  status: 'paid' | 'verified' | 'processing' | 'denied';
};

const statusStyles: Record<ClaimStatusProps['status'], string> = {
  paid: 'bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/30',
  verified: 'bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/30',
  processing: 'bg-primary/20 text-primary-foreground border-primary/30 hover:bg-primary/30',
  denied: 'bg-destructive/20 text-destructive-foreground border-destructive/30 hover:bg-destructive/30',
};

export const ClaimStatus: React.FC<ClaimStatusProps> = ({ status }) => {
  return (
    <Badge
      variant="outline"
      className={cn(
        'px-3 py-1 text-sm font-medium capitalize border',
        statusStyles[status]
      )}
    >
      {status}
    </Badge>
  );
};
