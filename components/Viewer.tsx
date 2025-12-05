import React from 'react';
import { DocFile, OFFICE_MIME_TYPES, ViewMode } from '../types';
import { AlertCircle, Download, ExternalLink, FileText } from 'lucide-react';

interface ViewerProps {
  file: DocFile | null;
}

export const Viewer: React.FC<ViewerProps> = ({ file }) => {
  if (!file) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-slate-950 text-slate-400">
        <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6">
           <FileText className="w-10 h-10 opacity-20" />
        </div>
        <h3 className="text-xl font-medium text-slate-300 mb-2">No File Selected</h3>
        <p className="max-w-md text-center text-slate-500">
          Select a file from the sidebar to view its contents. 
          PDFs and Images are rendered natively.
        </p>
      </div>
    );
  }

  // Determine View Mode
  let mode = ViewMode.UNSUPPORTED;
  if (file.type === 'application/pdf') mode = ViewMode.PDF;
  else if (file.type.startsWith('image/')) mode = ViewMode.IMAGE;
  
  const isOffice = OFFICE_MIME_TYPES.includes(file.type);

  return (
    <div className="flex-1 h-full flex flex-col bg-slate-950 overflow-hidden relative">
      {/* Header Toolbar */}
      <div className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
         <div className="flex items-center gap-3 overflow-hidden">
            <h1 className="text-lg font-semibold text-slate-200 truncate" title={file.name}>
              {file.name}
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-800 text-slate-400 border border-slate-700">
              {file.type.split('/')[1] || 'FILE'}
            </span>
         </div>
         <div className="flex items-center gap-2">
            <a 
              href={file.url} 
              download={file.name}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative bg-slate-900/50 flex flex-col">
        {mode === ViewMode.PDF && (
          <iframe
            src={`${file.url}#toolbar=1&view=FitH`}
            className="w-full h-full border-none"
            title="PDF Viewer"
          />
        )}

        {mode === ViewMode.IMAGE && (
          <div className="w-full h-full flex items-center justify-center p-8 overflow-auto">
            <img
              src={file.url}
              alt={file.name}
              className="max-w-full max-h-full object-contain rounded shadow-lg border border-slate-800"
            />
          </div>
        )}

        {/* Office File Handling */}
        {isOffice && (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="bg-slate-800 p-6 rounded-2xl max-w-md w-full border border-slate-700 shadow-xl">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">
                Preview Not Available
              </h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Browser security policies prevent direct rendering of local Office files without a backend server.
              </p>
              
              <div className="bg-slate-900/50 rounded-lg p-4 mb-6 text-left border border-slate-800">
                 <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">File Details</h4>
                 <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                       <span className="text-slate-500">Name:</span>
                       <span className="text-slate-300 font-mono truncate ml-4">{file.name}</span>
                    </div>
                    <div className="flex justify-between">
                       <span className="text-slate-500">Size:</span>
                       <span className="text-slate-300 font-mono ml-4">{(file.size / 1024).toFixed(1)} KB</span>
                    </div>
                 </div>
              </div>

              <a
                href={file.url}
                download={file.name}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors font-medium text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Download to View
              </a>
            </div>
          </div>
        )}

        {/* Generic Unsupported */}
        {!isOffice && mode === ViewMode.UNSUPPORTED && (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
             <p>Preview format not supported.</p>
          </div>
        )}
      </div>
    </div>
  );
};
