'use client';

import React, { useState } from 'react';
import { FileText, Trash2, Upload } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, toast } from '@nack/theme-next-pelagic';

const FileDemo = () => {
  const [files, setFiles] = useState<File[]>([]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const added = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...added]);
    toast.success(`${added.length} file(s) selected`);
  };

  return (
    <Card>
      <CardHeader><CardTitle>File Upload</CardTitle></CardHeader>
      <CardContent className="grid gap-4">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-10 text-center transition-colors hover:bg-muted/50">
          <Upload className="mb-3 size-8 text-primary" />
          <p className="text-sm font-medium text-foreground">Click to select files</p>
          <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
          <input type="file" multiple className="hidden" onChange={onFileChange} />
        </label>

        {files.length > 0 && (
          <div className="grid gap-2">
            {files.map((file, i) => (
              <div key={`${file.name}-${i}`} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <FileText className="size-4 text-primary" />
                  <span className="text-sm font-medium">{file.name}</span>
                  <Badge variant="secondary">{(file.size / 1024).toFixed(1)} KB</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label="Remove file"
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FileDemo;
