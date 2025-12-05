import React, { useCallback } from 'react';
import { Upload, FileUp } from 'lucide-react';

interface DropZoneProps {
  onFileSelect: (files: FileList | null) => void;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFileSelect }) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      onFileSelect(e.dataTransfer.files);
    },
    [onFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFileSelect(e.target.files);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="border-2 border-dashed border-slate-600 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-blue-500 hover:bg-slate-800/50 transition-all cursor-pointer group h-64 w-full max-w-lg mx-auto"
    >
      <input
        type="file"
        multiple
        onChange={handleChange}
        className="hidden"
        id="file-upload"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
      />
      <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer w-full h-full justify-center">
        <div className="bg-slate-800 p-4 rounded-full mb-4 group-hover:bg-blue-500/20 transition-colors">
          <Upload className="w-8 h-8 text-blue-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200 mb-2">Click to upload or drag & drop</h3>
        <p className="text-sm text-slate-500 text-center px-4">
          Supported: PDF, Images. <br/>
          (Office files supported for management)
        </p>
      </label>
    </div>
  );
};
