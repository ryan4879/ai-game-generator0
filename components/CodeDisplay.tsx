
import React, { useState } from 'react';
import type { Language } from '../constants';
import { Check, Clipboard } from 'lucide-react';

interface CodeDisplayProps {
  code: string;
  language: Language | null;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-gray-900 h-full relative">
      <div className="absolute top-2 left-4 rtl:right-4 rtl:left-auto flex items-center gap-4">
          <button
              onClick={handleCopy}
              className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors"
          >
              {copied ? <Check size={16} className="text-green-400" /> : <Clipboard size={16} />}
              {copied ? 'تم النسخ!' : 'نسخ الكود'}
          </button>
          <span className="text-xs font-mono bg-gray-700 px-2 py-1 rounded">
            {language?.name || 'Code'}
          </span>
      </div>
      <pre className="h-full w-full overflow-auto p-4 pt-14 text-sm">
        <code className={`language-${language?.id}`}>{code}</code>
      </pre>
    </div>
  );
};

export default CodeDisplay;
