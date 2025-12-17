
'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileText, Loader2, Trash2 } from 'lucide-react';

export default function AdminResearchPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchUploadedFiles = async () => {
    try {
      const response = await fetch('/api/research/upload');
      const data = await response.json();
      if (response.ok) {
        setUploadedFiles(data.files);
      } else {
        throw new Error(data.error || 'Failed to fetch files');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error fetching files',
        description: error.message,
      });
    }
  };

  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a file to upload.',
      });
      return;
    }

    setIsLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/research/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: 'Upload Successful',
          description: `${file.name} has been added to the knowledge base.`,
        });
        setFile(null);
        fetchUploadedFiles(); // Refresh the file list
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
  
    const handleDelete = async (filename: string) => {
    if (!confirm(`Are you sure you want to delete ${filename}?`)) {
      return;
    }

    try {
      const response = await fetch('/api/research/upload', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename }),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: 'File Deleted',
          description: `${filename} has been removed.`,
        });
        fetchUploadedFiles(); // Refresh the file list
      } else {
        throw new Error(result.error || 'Deletion failed');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Deletion Error',
        description: error.message,
      });
    }
  };


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-2xl">Upload Research Paper</CardTitle>
          <CardDescription>Add a new document to the AI's knowledge base. Accepted formats: .txt, .md</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="file" onChange={handleFileChange} accept=".txt,.md" />
          {file && <p className="text-sm text-muted-foreground">Selected: {file.name}</p>}
          <Button onClick={handleUpload} disabled={isLoading || !file}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            Upload Document
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-2xl">Knowledge Base</CardTitle>
          <CardDescription>Documents currently available to the AI Research agent.</CardDescription>
        </CardHeader>
        <CardContent>
          {uploadedFiles.length > 0 ? (
            <ul className="space-y-2">
              {uploadedFiles.map(filename => (
                <li key={filename} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>{filename}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDelete(filename)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-8">No research papers uploaded yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
