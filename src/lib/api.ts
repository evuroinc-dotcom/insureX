
export async function submitClaim(data: { petId: string; incidentDate: string; notes: string; files: File[] }) {
  try {
    const formData = new FormData();
    formData.append('petId', data.petId);
    formData.append('incidentDate', data.incidentDate);
    formData.append('notes', data.notes);
    data.files.forEach(file => {
        formData.append('files', file);
    });

    const res = await fetch('/api/claims', {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'API request failed');
    }
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
