
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const UPLOAD_DIR = path.join(process.cwd(), 'private/research_papers');

export async function GET(req: NextRequest) {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const files = await fs.readdir(UPLOAD_DIR);
    return NextResponse.json({ files });
  } catch (error) {
    console.error('Error reading upload directory:', error);
    return NextResponse.json({ error: 'Could not retrieve file list.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    if (!file.name.endsWith('.txt') && !file.name.endsWith('.md')) {
        return NextResponse.json({ error: 'Invalid file type. Only .txt and .md allowed.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '');
    const filePath = path.join(UPLOAD_DIR, sanitizedName);
    
    await fs.writeFile(filePath, buffer);

    return NextResponse.json({ success: true, message: 'File uploaded successfully' });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: error.message || 'File upload failed.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { filename } = await req.json();

    if (!filename || typeof filename !== 'string') {
      return NextResponse.json({ error: 'Invalid filename provided.' }, { status: 400 });
    }

    const sanitizedFilename = path.basename(filename);
    const filePath = path.join(UPLOAD_DIR, sanitizedFilename);
    
    await fs.access(filePath);
    await fs.unlink(filePath);
    
    return NextResponse.json({ success: true, message: 'File deleted successfully.' });
  } catch (error: any) {
    console.error('File deletion error:', error);
    if (error.code === 'ENOENT') {
        return NextResponse.json({ error: 'File not found.' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to delete file.' }, { status: 500 });
  }
}
