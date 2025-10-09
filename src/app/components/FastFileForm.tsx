
'use client';
import { useState } from 'react';
import { SmartUpload } from './SmartUpload';
import { validateClaim } from '@/lib/validators';
import { submitClaim } from '@/lib/api';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function FastFileForm() {
  const [formData, setFormData] = useState<{petId: string; incidentDate: string; notes: string; files: File[]}>({ petId: '', incidentDate: '', notes: '', files: [] });
  const [status, setStatus] = useState('');
  const { toast } = useToast();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateClaim(formData);
    if (errors.length) {
        toast({
            variant: 'destructive',
            title: 'Validation Error',
            description: errors.join(', '),
        });
        return;
    }

    const result = await submitClaim(formData);
    if (result.success) {
        toast({
            title: 'Claim Submitted!',
            description: 'Your claim has been received.',
        });
    } else {
        toast({
            variant: 'destructive',
            title: 'Submission Failed',
            description: result.error,
        });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input type="text" placeholder="Pet ID" onChange={e => setFormData({ ...formData, petId: e.target.value })} required/>
      <Input type="date" onChange={e => setFormData({ ...formData, incidentDate: e.target.value })} required/>
      <Textarea placeholder="Notes about the incident..." onChange={e => setFormData({ ...formData, notes: e.target.value })} />
      <SmartUpload onUpload={(files: File[]) => setFormData({ ...formData, files })} />
      <Button type="submit" className="w-full">Submit Claim</Button>
    </form>
  );
}
