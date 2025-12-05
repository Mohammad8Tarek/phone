import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { CodeViewer } from './components/CodeViewer';
import { androidFiles } from './data/androidSource';
import { ProjectFile } from './types';
import { Menu, Smartphone } from 'lucide-react';

const App: React.FC = () => {
  const [selectedFileId, setSelectedFileId] = useState<string | null>(androidFiles[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const selectedFile = androidFiles.find((f) => f.id === selectedFileId) || null;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Header (Top Bar) */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-3">
           <div className="md:hidden">
             <button onClick={() => setIsMobileMenuOpen(true)} className="p-1 text-slate-400 hover:text-white">
               <Menu className="w-6 h-6" />
             </button>
           </div>
           <div className="flex items-center gap-2">
             <div className="bg-blue-600 p-1.5 rounded-lg">
               <Smartphone className="w-5 h-5 text-white" />
             </div>
             <div>
                <h1 className="text-sm font-bold text-white leading-none">Android Project Generator</h1>
                <p className="text-[10px] text-slate-400 mt-0.5">Mohamed Tarek PDF & Office</p>
             </div>
           </div>
        </div>
        <div className="text-xs text-slate-500 hidden md:block">
           Read-Only Preview
        </div>
      </div>

      <div className="pt-14 flex w-full h-full">
        {/* Sidebar */}
        <div 
          className={`fixed inset-y-0 left-0 z-30 pt-14 transform transition-transform duration-300 md:relative md:translate-x-0 md:pt-0 ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          } h-full`}
        >
          <Sidebar
            files={androidFiles}
            selectedFileId={selectedFileId}
            onSelectFile={(file) => {
              setSelectedFileId(file.id);
              setIsMobileMenuOpen(false);
            }}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
          <CodeViewer file={selectedFile} />
        </div>
      </div>
    </div>
  );
};

export default App;