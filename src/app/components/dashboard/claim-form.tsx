
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function ClaimForm() {
  const [formData, setFormData] = useState({
    petName: '',
    species: '',
    dob: '',
    policyNumber: '',
    coverageType: '',
    visitDate: '',
    clinicName: '',
    clinicAddress: '',
    reason: '',
    diagnosis: '',
    treatment: '',
    followUp: false,
    totalCost: '',
    paidAmount: '',
    reimbursement: '',
    paymentMethod: '',
    consent: false,
    shareRecords: false,
    creditReporting: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    const checked = target.checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSelectChange = (name: string) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handleCheckboxChange = (name: string) => (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [name]: checked,
    }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Claim Submitted:', formData);
    // TODO: Trigger API call or redirect to status dashboard
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-800">File a Claim – Vet Visit</h2>

      {/* Pet & Policy Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="petName" placeholder="Pet Name" onChange={handleChange} />
        <Input name="species" placeholder="Species/Breed" onChange={handleChange} />
        <Input name="dob" type="date" onChange={handleChange} />
        <Input name="policyNumber" placeholder="Policy #" onChange={handleChange} />
        <Select name="coverageType" onValueChange={handleSelectChange('coverageType')}>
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
        <Input name="visitDate" type="date" onChange={handleChange} />
        <Input name="clinicName" placeholder="Clinic Name" onChange={handleChange} />
        <Input name="clinicAddress" placeholder="Clinic Address" className="md:col-span-2" />
      </div>
      <Textarea name="reason" placeholder="Reason for Visit" onChange={handleChange} />
      <Textarea name="diagnosis" placeholder="Diagnosis (optional)" onChange={handleChange} />
      <Textarea name="treatment" placeholder="Treatment Provided" onChange={handleChange} />
      <div className="flex items-center space-x-2">
        <Checkbox id="followUp" name="followUp" onCheckedChange={handleCheckboxChange('followUp')} />
        <Label htmlFor="followUp">Follow-up Required?</Label>
      </div>

      {/* Cost Breakdown */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="totalCost" placeholder="Total Cost" type="number" onChange={handleChange} />
        <Input name="paidAmount" placeholder="Amount Paid" type="number" onChange={handleChange} />
        <Input name="reimbursement" placeholder="Reimbursement Requested" type="number" onChange={handleChange} />
        <Select name="paymentMethod" onValueChange={handleSelectChange('paymentMethod')}>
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
            <Checkbox id="consent" name="consent" onCheckedChange={handleCheckboxChange('consent')} />
            <Label htmlFor="consent">I confirm the information is accurate and complete.</Label>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox id="shareRecords" name="shareRecords" onCheckedChange={handleCheckboxChange('shareRecords')} />
            <Label htmlFor="shareRecords">I consent to share medical records for claim processing.</Label>
        </div>
        <div className="flex items-center space-x-2">
            <Checkbox id="creditReporting" name="creditReporting" onCheckedChange={handleCheckboxChange('creditReporting')} />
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
