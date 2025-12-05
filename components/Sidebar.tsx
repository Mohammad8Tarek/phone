import React from 'react';
import { Folder, FileCode, FileJson, Coffee, Braces } from 'lucide-react';
import { ProjectFile } from '../types';

interface SidebarProps {
  files: ProjectFile[];
  selectedFileId: string | null;
  onSelectFile: (file: ProjectFile) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  files,
  selectedFileId,
  onSelectFile,
}) => {
  
  const getFileIcon = (file: ProjectFile) => {
    switch(file.language) {
      case 'kotlin': return <Coffee className="w-4 h-4 text-orange-500" />;
      case 'xml': return <FileCode className="w-4 h-4 text-blue-400" />;
      case 'gradle': return <FileJson className="w-4 h-4 text-green-500" />;
      default: return <Braces className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="w-80 bg-slate-900 border-r border-slate-700 flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-slate-700 bg-slate-900">
        <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2 uppercase tracking-wider">
           Project Structure
        </h2>
        <p className="text-xs text-slate-500 mt-1">Android View</p>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <div className="text-xs font-mono">
           {/* Simulated Tree Structure Header */}
           <div className="flex items-center gap-1 px-2 py-1 text-slate-400">
              <Folder className="w-4 h-4 text-slate-500" />
              <span>MohamedTarekPDF</span>
           </div>
           
           <div className="pl-4 border-l border-slate-800 ml-2 mt-1 space-y-0.5">
              {files.map((file) => (
                <div
                  key={file.id}
                  onClick={() => onSelectFile(file)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                    selectedFileId === file.id
                      ? 'bg-blue-600/20 text-blue-300'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {getFileIcon(file)}
                  <span className="truncate">{file.name}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-700 bg-slate-900">
         <div className="flex flex-col gap-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Generated For</span>
            <span className="text-xs text-slate-300">Mohamed Tarek</span>
            <span className="text-[10px] text-slate-600">medo.mt90@gmail.com</span>
         </div>
      </div>
    </div>
  );
};