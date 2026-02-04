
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

async function sendClaimConfirmationEmail(fields: formidable.Fields) {
    const userEmail = "user@example.com"; // In a real app, you'd get this from the user's session or the form
    const emailSubject = "Your InsureChime Claim has been Submitted";
    const emailBody = `
Hello,

Claim submitted through InsureChime platform (insurechimepets.com). We will be in touch. Follow medical procedures and common care courtesy. Be healthy be happy, InsureChime

Claim Details:
Policy #: ${fields.policyNumber}
Pet Name: ${fields.petName}
Visit Date: ${fields.visitDate}
    `;

    // In a real application, you would use an email service like Nodemailer, SendGrid, or AWS SES here.
    // For this simulation, we will just log it to the console.
    console.log("--- SIMULATING EMAIL ---");
    console.log(`To: ${userEmail}`);
    console.log(`Subject: ${emailSubject}`);
    console.log("Body:", emailBody);
    console.log("----------------------");

    // This is where the actual email sending logic would go.
    // For example, with Nodemailer:
    //
    // let transporter = nodemailer.createTransport({
    //   host: "smtp.example.com",
    //   port: 587,
    //   secure: false, // true for 465, false for other ports
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASS,
    //   },
    // });
    //
    // await transporter.sendMail({
    //   from: '"InsureChime" <no-reply@insurechimepets.com>',
    //   to: userEmail,
    //   subject: emailSubject,
    //   text: emailBody,
    // });
    
    return Promise.resolve();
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
    
    const claimId = generateClaimId();

    // Simulate sending email
    await sendClaimConfirmationEmail(fields);


    // Optional: Save to database
    // await db.claims.create({ ...fields, files, claimId });

    // Optional: Trigger credit reporting logic
    if (creditReporting === 'true') {
      // await triggerCreditBureauReport(policyNumber);
      console.log('Credit reporting triggered for', policyNumber);
    }

    // Optional: Trigger smart contract reimbursement
    // await triggerWalletReimbursement(policyNumber, reimbursement);
    console.log('Wallet reimbursement triggered for', policyNumber, 'amount', reimbursement);


    return NextResponse.json({ message: 'Claim submitted successfully', claimId: claimId }, { status: 200 });

  } catch (error) {
    console.error('Claim submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
