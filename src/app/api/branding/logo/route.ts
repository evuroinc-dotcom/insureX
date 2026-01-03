
import { NextRequest, NextResponse } from 'next/server';
import formidable from 'formidable';
import fs from 'fs/promises';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

const UPLOAD_DIR = path.join(process.cwd(), 'public');

export async function POST(req: NextRequest) {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    const form = formidable({
      uploadDir: UPLOAD_DIR,
      keepExtensions: true,
      filename: () => 'logo.svg', // Always name the file logo.svg
      filter: ({ mimetype }) => {
        return mimetype === 'image/svg+xml';
      },
    });

    const file = await new Promise<formidable.File | undefined>((resolve, reject) => {
        form.parse(req as any, (err, fields, files) => {
            if (err) {
                return reject(err);
            }
            if (!files.logo || files.logo.length === 0) {
                return reject(new Error('No file uploaded or incorrect field name. Expected "logo".'));
            }
            const uploadedFile = Array.isArray(files.logo) ? files.logo[0] : files.logo;
            
            if (uploadedFile.mimetype !== 'image/svg+xml') {
                 // Even though we filter, formidable might still save a temp file. Clean it up.
                fs.unlink(uploadedFile.filepath).catch(console.error);
                return reject(new Error('Invalid file type. Only SVG is allowed.'));
            }
            
            // formidable creates a new file path, we need to rename it to be logo.svg
            const newPath = path.join(UPLOAD_DIR, 'logo.svg');
            fs.rename(uploadedFile.filepath, newPath).then(() => {
                 resolve(uploadedFile);
            }).catch(reject);

        });
    });

    if (!file) {
      throw new Error('Upload failed or file type not allowed.');
    }

    return NextResponse.json({ success: true, message: 'Logo uploaded successfully' });

  } catch (error: any) {
    console.error('Logo upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
