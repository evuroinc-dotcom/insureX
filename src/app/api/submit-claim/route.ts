
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const uploadsDir = path.join(process.cwd(), 'public/uploads');

function generateClaimId() {
  return 'CLM-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

async function sendClaimConfirmationEmail(data: any) {
    const userEmail = "user@example.com";
    const emailSubject = "Your InsureChime Claim has been Submitted";
    const emailBody = `
Hello,

Claim submitted through InsureChime platform (www.insurechimepets.com). We will be in touch.

Claim Details:
Policy #: ${data.policyNumber}
Pet Name: ${data.petName}
Visit Date: ${data.visitDate}
    `;

    console.log("--- SIMULATING EMAIL ---");
    console.log(`To: ${userEmail}`);
    console.log(`Subject: ${emailSubject}`);
    console.log("Body:", emailBody);
    console.log("----------------------");
    
    return Promise.resolve();
}

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
    const formData = await req.formData();

    const data: any = {};
    formData.forEach((value, key) => {
        if (typeof value === 'string') {
            data[key] = value;
        }
    });

    if (!data.petName || !data.policyNumber || !data.visitDate || !data.clinicName || !data.totalCost || !data.paidAmount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    const claimId = generateClaimId();
    await sendClaimConfirmationEmail(data);

    // Save any uploaded files
    const files = formData.getAll('files') as File[];
    for (const file of files) {
        if (file && file.size > 0) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const fileName = `${Date.now()}-${file.name}`;
            await fs.writeFile(path.join(uploadsDir, fileName), buffer);
        }
    }

    if (data.creditReporting === 'true') {
      console.log('Credit reporting triggered for', data.policyNumber);
    }

    return NextResponse.json({ message: 'Claim submitted successfully', claimId: claimId }, { status: 200 });

  } catch (error: any) {
    console.error('Claim submission error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
