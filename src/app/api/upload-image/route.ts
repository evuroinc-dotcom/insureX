
import { NextRequest, NextResponse } from 'next/server';
import formidable from 'formidable';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs/promises';

export const config = {
  api: {
    bodyParser: false,
  },
};

// IMPORTANT: Move these to .env.local in a real application
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

const formidableParse = (req: NextRequest): Promise<{ fields: formidable.Fields; files: formidable.Files }> => {
    return new Promise((resolve, reject) => {
        const form = formidable({});
        form.parse(req as any, (err, fields, files) => {
            if (err) {
                reject(err);
            }
            resolve({ fields, files });
        });
    });
};


export async function POST(req: NextRequest) {
  try {
    const { files } = await formidableParse(req);
    const file = Array.isArray(files.file) ? files.file[0] : files.file;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    // Upload the file to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(file.filepath, {
      folder: 'insurechime_pets', // Optional: organize uploads in a folder
    });

    // Clean up the temporary file
    await fs.unlink(file.filepath);

    return NextResponse.json({ 
        secure_url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
     });

  } catch (error: any) {
    console.error('Image upload error:', error);
    return NextResponse.json({ error: 'Image upload failed.', details: error.message }, { status: 500 });
  }
}
