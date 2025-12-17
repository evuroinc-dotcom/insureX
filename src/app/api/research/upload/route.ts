
import { NextRequest, NextResponse } from 'next/server';
import formidable from 'formidable';
import fs from 'fs/promises';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

const UPLOAD_DIR = path.join(process.cwd(), '/private/research_papers');

// Ensure the upload directory exists
const ensureUploadDir = async () => {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  } catch (error) {
    console.error('Error creating upload directory:', error);
  }
};
ensureUploadDir();

export async function GET(req: NextRequest) {
  try {
    const files = await fs.readdir(UPLOAD_DIR);
    return NextResponse.json({ files });
  } catch (error) {
    console.error('Error reading upload directory:', error);
    return NextResponse.json({ error: 'Could not retrieve file list.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const form = formidable({
    uploadDir: UPLOAD_DIR,
    keepExtensions: true,
    // @ts-ignore
    filename: (name, ext, part) => {
      // Sanitize the filename to prevent directory traversal
      const sanitizedName = part.originalFilename?.replace(/[^a-zA-Z0-9._-]/g, '') || 'upload';
      return sanitizedName;
    },
    filter: ({ mimetype }) => {
      // Allow only text files
      return mimetype?.startsWith('text/') === true;
    },
  });

  try {
    await new Promise<void>((resolve, reject) => {
      form.parse(req as any, (err, fields, files) => {
        if (err) {
          reject(err);
          return;
        }
        if (!files.file) {
            reject(new Error('No file uploaded or file type not allowed.'));
            return;
        }
        resolve();
      });
    });
    return NextResponse.json({ success: true, message: 'File uploaded successfully' });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: error.message || 'File upload failed.' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { filename } = await req.json();

    if (!filename || typeof filename !== 'string') {
      return NextResponse.json({ error: 'Invalid filename provided.' }, { status: 400 });
    }

    // Sanitize filename to prevent directory traversal attacks
    const sanitizedFilename = path.basename(filename);
    if (sanitizedFilename !== filename) {
        return NextResponse.json({ error: 'Invalid file path.' }, { status: 400 });
    }

    const filePath = path.join(UPLOAD_DIR, sanitizedFilename);
    
    // Check if file exists before attempting to delete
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
