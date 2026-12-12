'use client';

import React, { useState } from 'react';
import { Check, Code, Copy, Eye } from 'lucide-react';
import { Badge, Button, Card, cn } from '@nack/theme-next-pelagic';

interface BlockViewerProps {
  header: string;
  code: string;
  new?: boolean;
  free?: boolean;
  containerClassName?: string;
  previewStyle?: React.CSSProperties;
  children: React.ReactNode;
}

const BlockViewer = (props: BlockViewerProps) => {
  const [blockView, setBlockView] = useState<'PREVIEW' | 'CODE'>('PREVIEW');
  const [copied, setCopied] = useState(false);

  const copyCode = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await navigator.clipboard.writeText(props.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-3">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <span>{props.header}</span>
          {props.new && <Badge variant="info">NEW</Badge>}
          {props.free && <Badge variant="success">FREE</Badge>}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={blockView === 'PREVIEW' ? 'default' : 'outline'}
            onClick={() => setBlockView('PREVIEW')}
          >
            <Eye className="size-3.5" />
            Preview
          </Button>
          <Button
            type="button"
            size="sm"
            variant={blockView === 'CODE' ? 'default' : 'outline'}
            onClick={() => setBlockView('CODE')}
          >
            <Code className="size-3.5" />
            Code
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={copyCode} aria-label="Copy code">
            {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
          </Button>
        </div>
      </div>

      <div className="p-0">
        {blockView === 'PREVIEW' ? (
          <div className={cn('p-6', props.containerClassName)} style={props.previewStyle}>
            {props.children}
          </div>
        ) : (
          <pre className="m-0 max-h-96 overflow-auto bg-zinc-950 p-4 text-xs text-zinc-100">
            <code>{props.code}</code>
          </pre>
        )}
      </div>
    </Card>
  );
};

export default BlockViewer;
