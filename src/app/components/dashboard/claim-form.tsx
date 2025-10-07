'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export function ClaimForm() {
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('/api/submit-claim', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        console.log('Claim Submitted:', result);
        toast({
          title: "Claim Submitted!",
          description: `Your claim ID is ${result.claimId}. We will review it shortly.`,
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error(result.error || 'Something went wrong');
      }
    } catch (error: any) {
        console.error('Claim submission error:', error);
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: error.message || "Could not submit your claim. Please try again.",
        });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6" method="POST" encType="multipart/form-data">
      <h2 className="text-2xl font-bold text-center text-gray-800">File a Claim – Vet Visit</h2>

      {/* Pet & Policy Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="petName" placeholder="Pet Name" required />
        <Input name="species" placeholder="Species/Breed" />
        <Input name="dob" type="date" />
        <Input name="policyNumber" placeholder="Policy #" required />
        <Select name="coverageType">
          <SelectTrigger>
            <SelectValue placeholder="Coverage Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Accident">Accident</SelectItem>
            <SelectItem value="Illness">Illness</SelectItem>
            <SelectItem value="Routine">Routine Care</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Visit Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="visitDate" type="date" required />
        <Input name="clinicName" placeholder="Clinic Name" required />
        <Input name="clinicAddress" placeholder="Clinic Address" className="md:col-span-2" />
      </div>
      <Textarea name="reason" placeholder="Reason for Visit" />
      <Textarea name="diagnosis" placeholder="Diagnosis (optional)" />
      <Textarea name="treatment" placeholder="Treatment Provided" />
      <div className="flex items-center space-x-2">
        <Checkbox id="followUp" name="followUp" />
        <Label htmlFor="followUp">Follow-up Required?</Label>
      </div>

      {/* Cost Breakdown */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="totalCost" placeholder="Total Cost" type="number" step="0.01" required />
        <Input name="paidAmount" placeholder="Amount Paid" type="number" step="0.01" required />
        <Input name="reimbursement" placeholder="Reimbursement Requested" type="number" step="0.01" />
        <Select name="paymentMethod">
           <SelectTrigger>
            <SelectValue placeholder="Payment Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Credit Card">Credit Card</SelectItem>
            <SelectItem value="Debit">Debit</SelectItem>
            <SelectItem value="Wallet">Wallet</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Consent */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
            <Checkbox id="consent" name="consent" required />
            <Label htmlFor="consent">I confirm the information is accurate and complete.</Label>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox id="shareRecords" name="shareRecords" />
            <Label htmlFor="shareRecords">I consent to share medical records for claim processing.</Label>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox id="creditReporting" name="creditReporting" />
            <Label htmlFor="creditReporting">I authorize positive credit reporting for on-time premium payments.</Label>
        </div>
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">
        Submit Claim
      </Button>
    </form>
  );
}
