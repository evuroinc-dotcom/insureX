import type { LucideProps } from 'lucide-react';
import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Icons = {
  GlowingShield: ({ className, ...props }: LucideProps) => (
    <Shield className={cn('animate-glow', className)} {...props} />
  ),
};
