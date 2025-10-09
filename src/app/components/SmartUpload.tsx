
'use client';
import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';


export function SmartUpload({ onUpload }: { onUpload: (files: File[]) => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files || []);
    setFiles(fileList);
    onUpload(fileList);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const fileList = Array.from(e.dataTransfer.files || []);
      setFiles(fileList);
      onUpload(fileList);
      if(fileInputRef.current) {
          fileInputRef.current.files = e.dataTransfer.files;
      }
  };

  return (
    <div 
        className={cn(
            "flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-8 text-center h-full cursor-pointer",
            files.length > 0 && "border-primary/50 bg-primary/10"
        )}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
    >
      <Upload className="w-10 h-10 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">
        {files.length > 0 
            ? `${files.length} file(s) selected: ${files.map(f => f.name).join(', ')}`
            : "Drag & drop receipts or records here, or click to browse."
        }
        </p>
      <input 
        ref={fileInputRef}
        type="file" 
        multiple 
        accept=".pdf,.jpg,.jpeg,.png" 
        onChange={handleFiles}
        className="hidden"
     />
      <Button type="button" variant="secondary" size="sm">
          {files.length > 0 ? "Change Files" : "Select Files"}
      </Button>
    </div>
  );
}
