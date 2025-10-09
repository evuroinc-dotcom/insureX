
type ClaimData = {
    petId: string;
    incidentDate: string;
}

export function validateClaim(data: ClaimData): string[] {
  const errors: string[] = [];
  if (!data.petId) errors.push('Pet ID required');
  if (!data.incidentDate) errors.push('Incident date required');
  return errors;
}
