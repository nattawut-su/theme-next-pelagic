'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, File, Folder, FolderOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Checkbox } from '@nack/theme-next-pelagic';
import { NodeService, type TreeNode } from '@/demo/service/NodeService';

const TreeRow = ({ node, depth = 0 }: { node: TreeNode; depth?: number }) => {
  const [expanded, setExpanded] = useState(depth === 0);
  const [checked, setChecked] = useState(false);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  return (
    <div>
      <div className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted/60" style={{ paddingLeft: `${depth * 20 + 8}px` }}>
        {hasChildren ? (
          <button type="button" onClick={() => setExpanded((e) => !e)} className="text-muted-foreground cursor-pointer">
            {expanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        ) : (
          <span className="w-4" />
        )}
        <Checkbox checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
        {hasChildren ? (
          expanded ? <FolderOpen className="size-4 text-amber-500" /> : <Folder className="size-4 text-amber-500" />
        ) : (
          <File className="size-4 text-sky-500" />
        )}
        <span className="text-sm">{node.label}</span>
      </div>
      {hasChildren && expanded && node.children?.map((child) => <TreeRow key={child.key ?? child.label} node={child} depth={depth + 1} />)}
    </div>
  );
};

const TreeDemo = () => {
  const [files, setFiles] = useState<TreeNode[]>([]);

  useEffect(() => {
    NodeService.getFiles().then(setFiles);
  }, []);

  return (
    <Card>
      <CardHeader><CardTitle>Tree</CardTitle></CardHeader>
      <CardContent>
        <div className="rounded-lg border p-2">
          {files.map((node) => (
            <TreeRow key={node.key ?? node.label} node={node} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TreeDemo;
