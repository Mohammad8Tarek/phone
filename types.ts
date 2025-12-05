export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  content: string;
  language: 'kotlin' | 'xml' | 'gradle' | 'properties' | 'markdown';
}

export interface Folder {
  name: string;
  files: ProjectFile[];
  folders: Folder[];
  isOpen?: boolean;
}

// Keeping these for potential future use or backward compatibility if needed
export interface DocFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  lastModified: number;
}

export enum ViewMode {
  PDF = 'PDF',
  IMAGE = 'IMAGE',
  UNSUPPORTED = 'UNSUPPORTED'
}

export const OFFICE_MIME_TYPES = [
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation', // .pptx
];
