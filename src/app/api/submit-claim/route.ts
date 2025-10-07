
import { NextRequest, NextResponse } from 'next/server';
import formidable, { File } from 'formidable';
import fs from 'fs';
import path from 'path';

// This is required for formidable to work with Next.js App Router
export const config = {
  api: {
    bodyParser: false,
  },
};

const uploadsDir = path.join(process.cwd(), '/public/uploads');

// Ensure the uploads directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Promisify formidable's parse method
const parseForm = (req: NextRequest): Promise<{ fields: formidable.Fields; files: formidable.Files }> => {
  return new Promise((resolve, reject) => {
    const form = formidable({
      multiples: true,
      uploadDir: uploadsDir,
      keepExtensions: true,
      // @ts-ignore - bug in formidable types
      filename: (name, ext, part, form) => {
        return `${name}-${Date.now()}${ext}`;
      },
    });

    form.parse(req as any, (err, fields, files) => {
      if (err) return reject(err);
      resolve({ fields, files });
    });
  });
};


function generateClaimId() {
  return 'CLM-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

export async function POST(req: NextRequest) {
  if (req.method !== 'POST') {
    return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { fields, files } = await parseForm(req);

    const {
        petName,
        policyNumber,
        visitDate,
        clinicName,
        totalCost,
        paidAmount,
        creditReporting,
        reimbursement,
    } = fields;

    // Optional: Validate required fields
    if (!petName || !policyNumber || !visitDate || !clinicName || !totalCost || !paidAmount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Optional: Save to database
    // await db.claims.create({ ...fields, files });

    // Optional: Trigger credit reporting logic
    if (creditReporting === 'true') {
      // await triggerCreditBureauReport(policyNumber);
      console.log('Credit reporting triggered for', policyNumber);
    }

    // Optional: Trigger smart contract reimbursement
    // await triggerWalletReimbursement(policyNumber, reimbursement);
    console.log('Wallet reimbursement triggered for', policyNumber, 'amount', reimbursement);


    return NextResponse.json({ message: 'Claim submitted successfully', claimId: generateClaimId() }, { status: 200 });

  } catch (error) {
    console.error('Claim submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
