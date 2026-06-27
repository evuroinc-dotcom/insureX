
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const uploadsDir = path.join(process.cwd(), 'public/uploads');

function generateClaimId() {
  return 'CLM-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
    const formData = await req.formData();

    const petId = formData.get('petId');
    const incidentDate = formData.get('incidentDate');
    const notes = formData.get('notes');
    const files = formData.getAll('files') as File[];

    if (!petId || !incidentDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Save files if any
    for (const file of files) {
        if (file && file.size > 0) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const fileName = `${Date.now()}-${file.name}`;
            await fs.writeFile(path.join(uploadsDir, fileName), buffer);
        }
    }

    console.log('Claim Fields:', { petId, incidentDate, notes });

    return NextResponse.json({ 
        success: true, 
        message: 'Claim submitted successfully', 
        claimId: generateClaimId() 
    }, { status: 200 });

  } catch (error: any) {
    console.error('Claim submission error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Internal server error' }, { status: 500 });
  }
}
