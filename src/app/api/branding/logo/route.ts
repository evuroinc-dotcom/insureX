
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'public');

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    const formData = await req.formData();
    const file = formData.get('logo') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded. Expected "logo".' }, { status: 400 });
    }

    if (file.type !== 'image/svg+xml') {
      return NextResponse.json({ error: 'Invalid file type. Only SVG is allowed.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const newPath = path.join(UPLOAD_DIR, 'logo.svg');
    await fs.writeFile(newPath, buffer);

    return NextResponse.json({ success: true, message: 'Logo uploaded successfully' });

  } catch (error: any) {
    console.error('Logo upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
