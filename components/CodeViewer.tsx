import React from 'react';
import { ProjectFile } from '../types';
import { Copy, Check, FileText } from 'lucide-react';

interface CodeViewerProps {
  file: ProjectFile | null;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ file }) => {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setCopied(false);
  }, [file]);

  const handleCopy = () => {
    if (file) {
      navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!file) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-slate-950 text-slate-400">
        <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6">
           <FileText className="w-10 h-10 opacity-20" />
        </div>
        <p className="text-slate-500">Select a file to view source code</p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-full flex flex-col bg-slate-950 overflow-hidden">
      {/* Header */}
      <div className="h-12 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-4 shrink-0">
         <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-xs font-mono text-slate-500">{file.path}</span>
         </div>
         <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs text-slate-300 transition-all border border-slate-700"
         >
            {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
         </button>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto bg-[#0d1117] p-4">
        <pre className="font-mono text-sm leading-relaxed">
          <code className="block text-slate-300 whitespace-pre">
            {file.content}
          </code>
        </pre>
      </div>
    </div>
  );
};