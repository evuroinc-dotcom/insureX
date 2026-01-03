
'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Upload, Loader2 } from 'lucide-react';
import Image from 'next/image';

export default function AdminBrandingPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'image/svg+xml') {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload an SVG file for the logo.',
        });
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select an SVG file to upload.',
      });
      return;
    }

    setIsLoading(true);
    const formData = new FormData();
    formData.append('logo', file);

    try {
      const response = await fetch('/api/branding/logo', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: 'Upload Successful',
          description: 'Your new logo has been uploaded. It may take a moment to appear.',
        });
        // Force a reload of the page to show the new logo in the header
        window.location.reload();
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Upload Error',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold text-2xl">Site Branding</CardTitle>
        <CardDescription>Upload your company logo. The file must be in SVG format and will be applied across the site.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Input type="file" onChange={handleFileChange} accept="image/svg+xml" />
           {preview && (
            <div className="mt-4 p-4 border rounded-md flex flex-col items-center gap-4">
                 <p className="text-sm font-medium">Logo Preview:</p>
                 <Image src={preview} alt="Logo preview" width={100} height={100} className="max-w-[100px] max-h-[100px]" />
            </div>
           )}
        </div>
        <Button onClick={handleUpload} disabled={isLoading || !file}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
          Upload Logo
        </Button>
      </CardContent>
    </Card>
  );
}
