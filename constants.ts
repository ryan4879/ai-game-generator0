import React from 'react';
import { FileCode2, Code, Braces, Atom } from 'lucide-react';

export interface Language {
  id: string;
  name: string;
  extension: string;
  previewable: boolean;
  icon: React.ReactNode;
}

export const LANGUAGES: Language[] = [
  {
    id: 'html',
    name: 'HTML/JS/CSS',
    extension: 'html',
    previewable: true,
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file.
    icon: React.createElement(FileCode2, { size: 20 }),
  },
  {
    id: 'python',
    name: 'Python (Pygame)',
    extension: 'py',
    previewable: false,
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file.
    icon: React.createElement(Code, { size: 20 }),
  },
  {
    id: 'lua',
    name: 'Lua (LÖVE 2D)',
    extension: 'lua',
    previewable: false,
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file.
    icon: React.createElement(Braces, { size: 20 }),
  },
  {
    id: 'csharp',
    name: 'C# (Unity)',
    extension: 'cs',
    previewable: false,
    // FIX: Replaced JSX with React.createElement to be valid in a .ts file.
    icon: React.createElement(Atom, { size: 20 }),
  },
];
